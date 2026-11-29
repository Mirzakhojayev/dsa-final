"use client";
import {CheckCircle2, Loader2, Terminal, XCircle} from "lucide-react";
import Link from "next/link";
import React, {useState} from "react";
import type {RunResult, Verdict} from "@/types/run";

const verdictColor = (verdict: Verdict) =>
  verdict === "Accepted" ? "text-green-500" : "text-red-500";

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
  running: boolean;
  result: RunResult | null;
  error: string | null;
  // Set when the user must log in before running code.
  loginHref: string | null;
};

const ResultPanel = ({running, result, error, loginHref}: Props) => {
  const [selected, setSelected] = useState(0);
  const current = result?.results[Math.min(selected, result.results.length - 1)];

  return (
    <div className='h-full flex flex-col'>
      <div className='flex gap-1 items-center px-4 py-2 bg-[#333333] text-[#b4b4b4] text-sm'>
        <Terminal size={16} />
        <span>Natija</span>
      </div>

      <div className='flex-1 overflow-y-auto custom-scrollbar px-4 py-3 text-white'>
        {running && (
          <div className='flex items-center gap-2 text-[#b4b4b4]'>
            <Loader2
              size={18}
              className='animate-spin'
            />
            <span>Ishga tushirilmoqda...</span>
          </div>
        )}

        {!running && loginHref && (
          <div className='text-sm text-[#b4b4b4]'>
            <p>Kodni ishga tushirish uchun tizimga kiring.</p>
            <Link
              href={loginHref}
              className='inline-block mt-3 px-4 py-1 rounded bg-gray-100 text-black hover:opacity-70'>
              Kirish
            </Link>
          </div>
        )}

        {!running && error && <p className='text-red-400'>{error}</p>}

        {!running && !error && !loginHref && !result && (
          <p className='text-[#888888] text-sm'>
            Kodingizni test holatlarida tekshirish uchun &quot;Ishga tushirish&quot; tugmasini
            bosing.
          </p>
        )}

        {!running && !error && result && (
          <>
            <div className='flex items-baseline gap-3'>
              <h3 className={`text-xl font-semibold ${verdictColor(result.status)}`}>
                {result.status}
              </h3>
              <span className='text-sm text-[#888888]'>
                {result.passed} / {result.total} test o&apos;tdi
              </span>
            </div>

            {result.compileOutput ? (
              <Block
                label='Kompilyatsiya xatosi'
                tone='error'>
                {result.compileOutput}
              </Block>
            ) : (
              <>
                {/* Case tabs */}
                <div className='flex flex-wrap gap-2 mt-3'>
                  {result.results.map((r, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelected(idx)}
                      className={`flex items-center gap-1 rounded-md px-3 py-1 text-sm cursor-pointer ${
                        idx === selected ? "bg-[#444444]" : "bg-[#2f2f2f] hover:bg-[#3a3a3a]"
                      }`}>
                      {r.verdict === "Accepted" ? (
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
                      Case {idx + 1}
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
                    <Block label='Kirish (stdin)'>{current.input}</Block>
                    <Block label='Sizning natijangiz'>
                      {current.stdout?.trimEnd() || <span className='text-[#888888]'>(bo&apos;sh)</span>}
                    </Block>
                    <Block label='Kutilgan natija'>{current.expectedOutput}</Block>
                    {current.stderr && (
                      <Block
                        label='Xatolik (stderr)'
                        tone='error'>
                        {current.stderr}
                      </Block>
                    )}
                    {(current.time != null || current.memory != null) && (
                      <p className='mt-3 text-xs text-[#888888]'>
                        {current.time != null && `Vaqt: ${Math.round(current.time * 1000)} ms`}
                        {current.time != null && current.memory != null && " · "}
                        {current.memory != null &&
                          `Xotira: ${(current.memory / 1024).toFixed(1)} MB`}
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
