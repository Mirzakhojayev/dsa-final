"use client";
import {CheckCircle2, Clock, Loader2, Lock, Terminal, XCircle} from "lucide-react";
import Link from "next/link";
import React, {useState} from "react";
import type {RunResult, SubmitResult, Verdict} from "@/types/run";
import type {Usage} from "@/types/usage";

export type Outcome =
  | {kind: "run"; data: RunResult}
  | {kind: "submit"; data: SubmitResult};

// "limit" = the user hit their Run/Submit limit (429): shown as a notice, not an error.
export type ExecError = {tone: "error" | "limit"; message: string};

const verdictColor = (verdict: Verdict) =>
  verdict === "Accepted" ? "text-green-500" : "text-red-500";

const formatStats = (time: number | null, memory: number | null) =>
  [
    time != null && `Vaqt: ${Math.round(time * 1000)} ms`,
    memory != null && `Xotira: ${(memory / 1024).toFixed(1)} MB`,
  ]
    .filter(Boolean)
    .join(" · ");

// One tab per test case. Run results are all visible; submit results may be hidden.
type CaseTab = {
  label: string;
  verdict: Verdict;
  time: number | null;
  memory: number | null;
  details: {
    input: string;
    expectedOutput: string;
    stdout: string | null;
    stderr: string | null;
  } | null; // null = hidden test case
};

const toTabs = (outcome: Outcome): CaseTab[] => {
  if (outcome.kind === "run") {
    return outcome.data.results.map((r, i) => ({
      label: `Case ${i + 1}`,
      verdict: r.verdict,
      time: r.time,
      memory: r.memory,
      details: r,
    }));
  }
  let visible = 0;
  let hidden = 0;
  return outcome.data.results.map((r) =>
    r.hidden
      ? {label: `Yashirin ${++hidden}`, verdict: r.verdict, time: r.time, memory: r.memory, details: null}
      : {label: `Case ${++visible}`, verdict: r.verdict, time: r.time, memory: r.memory, details: r}
  );
};

const Block = ({
  label,
  children,
  tone = "normal",
}: {
  label: string;
  children: React.ReactNode;
  tone?: "normal" | "error";
}) => (
  <div className='mt-3'>
    <p className='text-xs font-medium text-[#888888] mb-1'>{label}</p>
    <pre
      className={`rounded-md bg-[#1c1c1c] px-3 py-2 text-sm font-mono whitespace-pre-wrap break-words ${
        tone === "error" ? "text-red-400" : "text-[#e6e6e6]"
      }`}>
      {children}
    </pre>
  </div>
);

type Props = {
  pending: "run" | "submit" | null;
  outcome: Outcome | null;
  error: ExecError | null;
  // Runs/Submits left today; null when logged out or not loaded yet.
  usage: Usage | null;
  // Set when the user must log in before running code.
  loginHref: string | null;
};

const ResultPanel = ({pending, outcome, error, usage, loginHref}: Props) => {
  const tabs = outcome ? toTabs(outcome) : [];
  // Open the first failing case, so the user sees what went wrong right away.
  const [selected, setSelected] = useState(() =>
    Math.max(0, tabs.findIndex((t) => t.verdict !== "Accepted"))
  );
  const current = tabs[Math.min(selected, tabs.length - 1)];
  const data = outcome?.data;

  return (
    <div className='h-full flex flex-col'>
      <div className='flex gap-1 items-center px-4 py-2 bg-[#333333] text-[#b4b4b4] text-sm'>
        <Terminal size={16} />
        <span>Natija</span>
        {usage && !usage.exempt && (
          <span
            className='ml-auto text-xs text-[#888888]'
            title='Kunlik limit Toshkent vaqti bilan soat 00:00 da yangilanadi'>
            Bugun qoldi: {usage.run.day.remaining} ta ishga tushirish · {usage.submit.day.remaining} ta
            yuborish
          </span>
        )}
      </div>

      <div className='flex-1 overflow-y-auto custom-scrollbar px-4 py-3 text-white'>
        {pending && (
          <div className='flex items-center gap-2 text-[#b4b4b4]'>
            <Loader2
              size={18}
              className='animate-spin'
            />
            <span>{pending === "submit" ? "Barcha testlar tekshirilmoqda..." : "Ishga tushirilmoqda..."}</span>
          </div>
        )}

        {!pending && loginHref && (
          <div className='text-sm text-[#b4b4b4]'>
            <p>Kodni ishga tushirish va yuborish uchun tizimga kiring.</p>
            <Link
              href={loginHref}
              className='inline-block mt-3 px-4 py-1 rounded bg-gray-100 text-black hover:opacity-70'>
              Kirish
            </Link>
          </div>
        )}

        {!pending && error?.tone === "limit" && (
          <p className='flex items-start gap-2 text-amber-400'>
            <Clock
              size={18}
              className='mt-0.5 shrink-0'
            />
            {error.message}
          </p>
        )}

        {!pending && error?.tone === "error" && <p className='text-red-400'>{error.message}</p>}

        {!pending && !error && !loginHref && !outcome && (
          <p className='text-[#888888] text-sm'>
            &quot;Ishga tushirish&quot; kodingizni namunaviy testlarda tekshiradi.
            &quot;Yuborish&quot; esa barcha, jumladan yashirin testlarda tekshirib, natijani saqlaydi.
          </p>
        )}

        {!pending && !error && outcome && data && (
          <>
            {/* Summary */}
            <div className='flex flex-wrap items-baseline gap-x-3 gap-y-1'>
              {outcome.kind === "submit" && (
                <span className='text-xs uppercase tracking-wide text-[#888888]'>Yuborish</span>
              )}
              <h3 className={`text-xl font-semibold ${verdictColor(data.status)}`}>
                {data.status}
              </h3>
              <span className='text-sm text-[#888888]'>
                {data.passed} / {data.total} test o&apos;tdi
              </span>
              {outcome.kind === "submit" && (
                <span className='text-sm text-[#888888]'>
                  {formatStats(outcome.data.time, outcome.data.memory)}
                </span>
              )}
            </div>

            {outcome.kind === "submit" && outcome.data.solved && (
              <p className='mt-2 text-sm text-green-400'>
                Tabriklaymiz! Masala yechildi va profilingizga qo&apos;shildi.
              </p>
            )}

            {data.compileOutput ? (
              <Block
                label='Kompilyatsiya xatosi'
                tone='error'>
                {data.compileOutput}
              </Block>
            ) : (
              <>
                {/* Case tabs */}
                <div className='flex flex-wrap gap-2 mt-3'>
                  {tabs.map((tab, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelected(idx)}
                      className={`flex items-center gap-1 rounded-md px-3 py-1 text-sm cursor-pointer ${
                        idx === selected ? "bg-[#444444]" : "bg-[#2f2f2f] hover:bg-[#3a3a3a]"
                      }`}>
                      {tab.verdict === "Accepted" ? (
                        <CheckCircle2
                          size={14}
                          className='text-green-500'
                        />
                      ) : (
                        <XCircle
                          size={14}
                          className='text-red-500'
                        />
                      )}
                      {!tab.details && (
                        <Lock
                          size={12}
                          className='text-[#888888]'
                        />
                      )}
                      {tab.label}
                    </button>
                  ))}
                </div>

                {current && (
                  <div>
                    {current.verdict !== "Accepted" && (
                      <p className={`mt-3 text-sm font-medium ${verdictColor(current.verdict)}`}>
                        {current.verdict}
                      </p>
                    )}

                    {current.details ? (
                      <>
                        <Block label='Kirish (stdin)'>{current.details.input}</Block>
                        <Block label='Sizning natijangiz'>
                          {current.details.stdout?.trimEnd() || (
                            <span className='text-[#888888]'>(bo&apos;sh)</span>
                          )}
                        </Block>
                        <Block label='Kutilgan natija'>{current.details.expectedOutput}</Block>
                        {current.details.stderr && (
                          <Block
                            label='Xatolik (stderr)'
                            tone='error'>
                            {current.details.stderr}
                          </Block>
                        )}
                      </>
                    ) : (
                      <p className='mt-3 text-sm text-[#888888]'>
                        Bu yashirin test: uning kirish va chiqish ma&apos;lumotlari ko&apos;rsatilmaydi.
                      </p>
                    )}

                    {formatStats(current.time, current.memory) && (
                      <p className='mt-3 text-xs text-[#888888]'>
                        {formatStats(current.time, current.memory)}
                      </p>
                    )}
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ResultPanel;
