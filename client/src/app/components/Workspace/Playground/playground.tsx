"use client";
import {ChevronDown, CloudUpload, Code2, Loader2, Play, RotateCcw} from "lucide-react";
import React, {useEffect, useImperativeHandle, useRef, useState, type Ref} from "react";
import dynamic from "next/dynamic";
import type {OnMount} from "@monaco-editor/react";
import LanguageModal from "./languageModal";
import ResultPanel, {type ExecError, type Outcome} from "./resultPanel";
import {useLanguageStore, type Language} from "@/store/useLanguageStore";
import {ApiError, getUsage, runCode, submitCode} from "@/lib/api";
import {useAuthStore} from "@/store/useAuthStore";
import type {Question} from "@/types/question";
import {isRateLimitError, type RateLimitError, type Usage} from "@/types/usage";
import {LANGUAGE_LABEL} from "@/lib/format";

const Editor = dynamic(() => import("@monaco-editor/react"), {ssr: false});

const LANGUAGES: Language[] = ["Cpp", "Python", "JavaScript", "Java"];

// Used only when a problem has no starter code for a language.
const fallbackCode: Record<Language, string> = {
  Cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    // Write your solution here

    return 0;
}
`,

  Python: `# Write your solution here
`,

  JavaScript: `// Write your solution here
`,

  Java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        // Write your solution here
    }
}
`,
};

// Code is saved per problem and per language, so switching languages or
// reloading the page never loses work.
const storageKey = (slug: string, lang: Language) => `dsa:code:${slug}:${lang}`;

// The problem's starter code (reads stdin, prints the result), or a generic template.
const starterFor = (question: Question, lang: Language) =>
  question.starterCode?.[lang] || fallbackCode[lang];

// Saved code wins over starter code.
const loadCode = (question: Question): Record<Language, string> => {
  const code = {} as Record<Language, string>;
  for (const lang of LANGUAGES) {
    const saved =
      typeof window === "undefined"
        ? null
        : window.localStorage.getItem(storageKey(question.slug, lang));
    code[lang] = saved ?? starterFor(question, lang);
  }
  return code;
};

const pad = (n: number) => String(n).padStart(2, "0");

// Friendly text for a 429 from /api/run or /api/submit.
const limitMessage = ({limit, retryAfter}: RateLimitError) => {
  if (limit.window === "minute") {
    return `Juda tez! ${retryAfter} soniyadan keyin qayta urinib ko'ring.`;
  }
  const what = limit.action === "run" ? "ishga tushirish" : "yuborish";
  const reset = new Date(limit.resetAt);
  return `Bugungi limit tugadi (kuniga ${limit.limit} ta ${what}). Soat ${pad(reset.getHours())}:${pad(
    reset.getMinutes()
  )} dan keyin yana urinib ko'ring.`;
};

// Lets the problem page put code into the editor (e.g. an old submission).
export type PlaygroundHandle = {
  // Switches to `lang` and replaces its code. Returns false if the user cancelled.
  loadCode: (lang: Language, value: string) => boolean;
};

type Props = {
  question: Question;
  ref?: Ref<PlaygroundHandle>;
  // Called after every finished Submit (to refresh the submissions list).
  onSubmitted?: () => void;
};

const Playground = ({question, ref, onSubmitted}: Props) => {
  const {language, setLanguage} = useLanguageStore();
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const [code, setCode] = useState(() => loadCode(question));

  const updateCode = (value: string) => {
    setCode((prev) => ({...prev, [language]: value}));
    window.localStorage.setItem(storageKey(question.slug, language), value);
  };

  useImperativeHandle(ref, () => ({
    loadCode: (lang, value) => {
      const current = code[lang];
      // Only ask when the user's own work would be lost.
      const wouldLoseWork = current !== value && current !== starterFor(question, lang);
      if (
        wouldLoseWork &&
        !window.confirm(`${LANGUAGE_LABEL[lang]} tahrirlagichidagi joriy kod almashtiriladi. Davom etasizmi?`)
      ) {
        return false;
      }
      setLanguage(lang);
      setCode((prev) => ({...prev, [lang]: value}));
      window.localStorage.setItem(storageKey(question.slug, lang), value);
      return true;
    },
  }));

  const resetCode = () => {
    if (!window.confirm("Kodni boshlang'ich holatiga qaytarasizmi?")) return;
    setCode((prev) => ({...prev, [language]: starterFor(question, language)}));
    window.localStorage.removeItem(storageKey(question.slug, language));
  };

  // ---------- Run / Submit ----------
  const [pending, setPending] = useState<"run" | "submit" | null>(null);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [execError, setExecError] = useState<ExecError | null>(null);
  const [execCount, setExecCount] = useState(0); // remounts ResultPanel to reset its tab
  const [needsLogin, setNeedsLogin] = useState(false);
  const {token, user, setUser, logout} = useAuthStore();

  // Runs/Submits left today. Reloaded on login and after every Run or Submit.
  const [usage, setUsage] = useState<Usage | null>(null);
  const [usageVersion, setUsageVersion] = useState(0);
  useEffect(() => {
    if (!token) return;
    const controller = new AbortController();
    getUsage(token, {signal: controller.signal})
      .then(setUsage)
      .catch(() => {}); // only informational; Run/Submit still report real errors
    return () => controller.abort();
  }, [token, usageVersion]);

  const execute = async (kind: "run" | "submit") => {
    if (pending) return;
    setExecError(null);
    if (!token) {
      setOutcome(null);
      setNeedsLogin(true);
      return;
    }

    setNeedsLogin(false);
    setPending(kind);
    const input = {slug: question.slug, language, code: code[language]};
    try {
      if (kind === "run") {
        setOutcome({kind, data: await runCode(input, token)});
      } else {
        const data = await submitCode(input, token);
        setOutcome({kind, data});
        onSubmitted?.();
        // Mirror the server: an accepted submission marks the problem as solved.
        if (data.solved && user && !user.solvedQuestions.includes(data.questionId)) {
          setUser({...user, solvedQuestions: [...user.solvedQuestions, data.questionId]});
        }
      }
      setExecCount((c) => c + 1);
    } catch (err) {
      setOutcome(null);
      if (err instanceof ApiError && err.status === 401) {
        logout(); // token expired or invalid
        setNeedsLogin(true);
      } else if (err instanceof ApiError && err.status === 429 && isRateLimitError(err.data)) {
        setExecError({tone: "limit", message: limitMessage(err.data)});
      } else {
        setExecError({tone: "error", message: err instanceof Error ? err.message : "Xatolik yuz berdi"});
      }
    } finally {
      setPending(null);
      setUsageVersion((v) => v + 1);
    }
  };

  // Ctrl/Cmd + Enter runs, Ctrl/Cmd + Shift + Enter submits. Editor commands are
  // registered once, so they call the latest `execute` through a ref.
  const executeRef = useRef(execute);
  useEffect(() => {
    executeRef.current = execute;
  });
  const onEditorMount: OnMount = (editor, monaco) => {
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () =>
      executeRef.current("run")
    );
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.Enter, () =>
      executeRef.current("submit")
    );
  };

  return (
    <div className='w-full'>
      <div className='bg-[#262626] m-1 rounded-xl flex flex-col h-screen overflow-hidden'>
        <div className='flex gap-1 items-center px-4 py-2 bg-[#333333] text-[#b4b4b4] text-sm rounded-t-xl'>
          <Code2 size={18} />
          <span>Code</span>
        </div>
        <div className='p-1 flex items-start justify-between'>
          <div>
            <button
              className='text-[#b4b4b4] flex items-center gap-1 cursor-pointer hover:bg-[#333333]/[0.7] px-1 rounded'
              onClick={() => setIsLanguageModalOpen(!isLanguageModalOpen)}>
              <span>{language}</span>
              <ChevronDown size={18} />
            </button>
            {isLanguageModalOpen && (
              <LanguageModal onClose={() => setIsLanguageModalOpen(false)} />
            )}
          </div>
          <div className='flex items-center gap-2'>
            <button
              className='text-[#b4b4b4] flex items-center cursor-pointer hover:bg-[#333333]/[0.7] p-1 rounded'
              onClick={resetCode}
              title='Kodni tiklash'>
              <RotateCcw size={16} />
            </button>
            <button
              className='flex items-center gap-1 rounded-md bg-[#3a3a3a] px-3 py-1 text-sm text-white cursor-pointer hover:bg-[#4a4a4a] disabled:opacity-60 disabled:cursor-not-allowed'
              onClick={() => execute("run")}
              disabled={pending !== null}
              title='Ishga tushirish (Ctrl + Enter)'>
              {pending === "run" ? (
                <Loader2
                  size={14}
                  className='animate-spin'
                />
              ) : (
                <Play size={14} />
              )}
              Ishga tushirish
            </button>
            <button
              className='flex items-center gap-1 rounded-md bg-green-700 px-3 py-1 text-sm text-white cursor-pointer hover:bg-green-600 disabled:opacity-60 disabled:cursor-not-allowed'
              onClick={() => execute("submit")}
              disabled={pending !== null}
              title='Yuborish (Ctrl + Shift + Enter)'>
              {pending === "submit" ? (
                <Loader2
                  size={14}
                  className='animate-spin'
                />
              ) : (
                <CloudUpload size={14} />
              )}
              Yuborish
            </button>
          </div>
        </div>
        <div className='h-[1px] w-full bg-[#4e4e4e]'></div>
        <div className='flex-1 min-h-0'>
          <Editor
            // A separate Monaco model per problem + language keeps undo history apart.
            path={`${question.slug}/${language}`}
            language={language.toLowerCase()}
            theme='vs-dark'
            height='100%'
            options={{
              fontSize: 14,
              minimap: {enabled: false},
              automaticLayout: true,
              scrollBeyondLastLine: false,
            }}
            value={code[language]}
            onChange={(value) => updateCode(value ?? "")}
            onMount={onEditorMount}
          />
        </div>
        <div className='h-[40%] min-h-[180px] border-t border-[#4e4e4e]'>
          <ResultPanel
            key={execCount}
            pending={pending}
            outcome={outcome}
            error={execError}
            usage={token ? usage : null}
            loginHref={needsLogin ? `/login?next=${encodeURIComponent(`/problem/${question.slug}`)}` : null}
          />
        </div>
      </div>
    </div>
  );
};

export default Playground;
