"use client";
import {ChevronDown, Code2, Loader2, Play, RotateCcw} from "lucide-react";
import React, {useEffect, useRef, useState} from "react";
import dynamic from "next/dynamic";
import type {OnMount} from "@monaco-editor/react";
import LanguageModal from "./languageModal";
import ResultPanel from "./resultPanel";
import {useLanguageStore, type Language} from "@/store/useLanguageStore";
import {runCode} from "@/lib/api";
import type {Question} from "@/types/question";
import type {RunResult} from "@/types/run";

const Editor = dynamic(() => import("@monaco-editor/react"), {ssr: false});

const LANGUAGES: Language[] = ["Cpp", "Python", "JavaScript", "Java"];

// Generic templates. TODO (step 4.4): per-problem starter code that reads stdin.
const defaultCode: Record<Language, string> = {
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

const loadCode = (slug: string): Record<Language, string> => {
  const code = {...defaultCode};
  if (typeof window === "undefined") return code;
  for (const lang of LANGUAGES) {
    const saved = window.localStorage.getItem(storageKey(slug, lang));
    if (saved !== null) code[lang] = saved;
  }
  return code;
};

type Props = {
  question: Question;
};

const Playground = ({question}: Props) => {
  const {language} = useLanguageStore();
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const [code, setCode] = useState(() => loadCode(question.slug));

  const updateCode = (value: string) => {
    setCode((prev) => ({...prev, [language]: value}));
    window.localStorage.setItem(storageKey(question.slug, language), value);
  };

  const resetCode = () => {
    if (!window.confirm("Kodni boshlang'ich holatiga qaytarasizmi?")) return;
    setCode((prev) => ({...prev, [language]: defaultCode[language]}));
    window.localStorage.removeItem(storageKey(question.slug, language));
  };

  // ---------- Run ----------
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [runError, setRunError] = useState<string | null>(null);
  const [runCount, setRunCount] = useState(0); // remounts ResultPanel to reset its tab

  const run = async () => {
    if (running) return;
    setRunning(true);
    setRunError(null);
    try {
      const res = await runCode({
        slug: question.slug,
        language,
        code: code[language],
      });
      setResult(res);
      setRunCount((c) => c + 1);
    } catch (err) {
      setResult(null);
      setRunError(err instanceof Error ? err.message : "Xatolik yuz berdi");
    } finally {
      setRunning(false);
    }
  };

  // Ctrl/Cmd + Enter runs the code. The editor command is registered once,
  // so it calls the latest `run` through a ref.
  const runRef = useRef(run);
  useEffect(() => {
    runRef.current = run;
  });
  const onEditorMount: OnMount = (editor, monaco) => {
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => runRef.current());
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
              onClick={run}
              disabled={running}
              title='Ishga tushirish (Ctrl + Enter)'>
              {running ? (
                <Loader2
                  size={14}
                  className='animate-spin'
                />
              ) : (
                <Play size={14} />
              )}
              Ishga tushirish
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
            key={runCount}
            running={running}
            result={result}
            error={runError}
          />
        </div>
      </div>
    </div>
  );
};

export default Playground;
