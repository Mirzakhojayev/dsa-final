"use client";

import {useEffect, useState} from "react";
import Link from "next/link";
import {Check, Copy, ExternalLink, FileInput, Loader2} from "lucide-react";
import {LANGUAGE_LABEL, formatDateTime} from "@/lib/format";
import type {Submission} from "@/types/submission";

export type SubmissionDetail =
  | {status: "loading"}
  | {status: "error"; message: string}
  | {status: "ready"; submission: Submission};

type Props = {
  detail: SubmissionDetail;
  // Show a "Masalani ochish" link (not needed on the problem's own page).
  showProblemLink?: boolean;
  // Loads the code into the editor; returns false if the user cancelled.
  onUseCode?: (submission: Submission) => boolean;
};

// The code of one submission, shown under its row in SubmissionsTable.
const SubmissionCode = ({detail, showProblemLink = true, onUseCode}: Props) => {
  const [copied, setCopied] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // "Nusxalandi" / "Yuklandi" go back to normal after 2 seconds.
  useEffect(() => {
    if (!copied && !loaded) return;
    const timer = setTimeout(() => {
      setCopied(false);
      setLoaded(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, [copied, loaded]);

  if (detail.status === "loading") {
    return (
      <div className='flex items-center gap-2 px-4 py-4 text-sm text-[#888888]'>
        <Loader2
          size={16}
          className='animate-spin'
        />
        Kod yuklanmoqda...
      </div>
    );
  }

  if (detail.status === "error") {
    return <p className='px-4 py-4 text-sm text-red-400'>Kodni yuklab bo&apos;lmadi: {detail.message}</p>;
  }

  const {submission} = detail;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(submission.code);
      setCopied(true);
    } catch {
      // Clipboard blocked (e.g. insecure context): nothing useful to do.
    }
  };

  return (
    <div className='px-4 py-3'>
      <div className='flex flex-wrap items-center gap-x-4 gap-y-2 mb-2 text-xs text-[#888888]'>
        <span>{LANGUAGE_LABEL[submission.language]}</span>
        <span>{formatDateTime(submission.createdAt)}</span>
        <span>
          {submission.passed} / {submission.total} test o&apos;tdi
        </span>
        <div className='ml-auto flex items-center gap-2'>
          {onUseCode && (
            <button
              onClick={() => setLoaded(onUseCode(submission))}
              className='flex items-center gap-1 rounded px-2 py-1 bg-[#2a2a2a] text-[#d0d0d0] cursor-pointer hover:bg-[#3a3a3a]'>
              {loaded ? <Check size={13} /> : <FileInput size={13} />}
              {loaded ? "Yuklandi" : "Tahrirlagichga yuklash"}
            </button>
          )}
          {showProblemLink && submission.question && (
            <Link
              href={`/problem/${submission.question.slug}`}
              className='flex items-center gap-1 rounded px-2 py-1 bg-[#2a2a2a] text-[#d0d0d0] hover:bg-[#3a3a3a]'>
              <ExternalLink size={13} />
              Masalani ochish
            </Link>
          )}
          <button
            onClick={copy}
            className='flex items-center gap-1 rounded px-2 py-1 bg-[#2a2a2a] text-[#d0d0d0] cursor-pointer hover:bg-[#3a3a3a]'>
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? "Nusxalandi" : "Nusxa olish"}
          </button>
        </div>
      </div>
      <pre className='max-h-96 overflow-auto custom-scrollbar rounded-md bg-[#0d0d0d] px-4 py-3 text-sm font-mono text-[#e6e6e6] whitespace-pre'>
        {submission.code}
      </pre>
    </div>
  );
};

export default SubmissionCode;
