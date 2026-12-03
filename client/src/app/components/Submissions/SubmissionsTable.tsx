"use client";

import {Fragment, useCallback, useEffect, useState} from "react";
import Link from "next/link";
import {ChevronDown, Loader2} from "lucide-react";
import SubmissionCode, {type SubmissionDetail} from "./SubmissionCode";
import {getMySubmissions, getSubmission} from "@/lib/api";
import {
  DIFFICULTY_COLOR,
  LANGUAGE_LABEL,
  formatDateTime,
  formatMemory,
  formatRuntime,
  timeAgo,
  verdictColor,
} from "@/lib/format";
import type {Submission, SubmissionListItem} from "@/types/submission";

const PAGE_SIZE = 20;
const SKELETON_ROWS = 4;

type Props = {
  token: string;
  // Only this problem's submissions (the Problem column is then hidden).
  question?: string;
  // Adds a "Tahrirlagichga yuklash" button to the code view (problem page).
  onUseCode?: (submission: Submission) => boolean;
};

// The logged-in user's submissions, newest first. "Ko'proq" loads the next page;
// clicking a row shows its code underneath.
const SubmissionsTable = ({token, question, onUseCode}: Props) => {
  const [items, setItems] = useState<SubmissionListItem[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [moreError, setMoreError] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [details, setDetails] = useState<Record<string, SubmissionDetail>>({});

  const columnCount = question ? 6 : 7;

  const loadFirst = useCallback(
    (signal?: AbortSignal) => {
      setLoading(true);
      setError(null);
      getMySubmissions({question, limit: PAGE_SIZE}, token, {signal})
        .then((page) => {
          setItems(page.submissions);
          setNextCursor(page.nextCursor);
        })
        .catch((err: Error) => {
          if (!signal?.aborted) setError(err.message);
        })
        .finally(() => {
          if (!signal?.aborted) setLoading(false);
        });
    },
    [token, question]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadFirst(controller.signal);
    return () => controller.abort();
  }, [loadFirst]);

  const loadMore = async () => {
    if (!nextCursor || loadingMore) return;
    setLoadingMore(true);
    setMoreError(null);
    try {
      const page = await getMySubmissions({question, limit: PAGE_SIZE, before: nextCursor}, token);
      setItems((prev) => [...prev, ...page.submissions]);
      setNextCursor(page.nextCursor);
    } catch (err) {
      setMoreError(err instanceof Error ? err.message : "Xatolik yuz berdi");
    } finally {
      setLoadingMore(false);
    }
  };

  // Open/close a row; its code is fetched the first time it is opened.
  const toggle = (id: string) => {
    if (openId === id) {
      setOpenId(null);
      return;
    }
    setOpenId(id);
    const status = details[id]?.status;
    if (status === "ready" || status === "loading") return;

    setDetails((prev) => ({...prev, [id]: {status: "loading"}}));
    getSubmission(id, token)
      .then((submission) => setDetails((prev) => ({...prev, [id]: {status: "ready", submission}})))
      .catch((err: Error) =>
        setDetails((prev) => ({...prev, [id]: {status: "error", message: err.message}}))
      );
  };

  if (loading) {
    return (
      <div className='space-y-2'>
        {Array.from({length: SKELETON_ROWS}).map((_, idx) => (
          <div
            key={idx}
            className='h-11 rounded-lg bg-[#151515] animate-pulse'
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className='rounded-lg bg-[#151515] px-4 py-6 text-center'>
        <p className='text-red-400'>Yuborishlarni yuklashda xatolik yuz berdi: {error}</p>
        <button
          onClick={() => loadFirst()}
          className='mt-3 px-4 py-1 rounded bg-gray-100 text-black cursor-pointer hover:opacity-70'>
          Qayta urinish
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <p className='rounded-lg bg-[#151515] px-4 py-6 text-center text-[#ADADAD]'>
        {question ? "Bu masala uchun hali yuborishlar yo'q." : "Hali yuborishlar yo'q."}
      </p>
    );
  }

  return (
    <div>
      <div className='overflow-x-auto'>
        <table
          className='w-full text-sm text-left'
          style={{borderCollapse: "separate", borderSpacing: "0px 6px"}}>
          <thead className='text-xs uppercase text-[#888888]'>
            <tr>
              <th className='px-4 py-2 font-medium'>Holat</th>
              {!question && <th className='px-4 py-2 font-medium'>Masala</th>}
              <th className='px-4 py-2 font-medium'>Til</th>
              <th className='px-4 py-2 font-medium'>Vaqt</th>
              <th className='px-4 py-2 font-medium'>Xotira</th>
              <th className='px-4 py-2 font-medium'>Sana</th>
              <th className='w-10'>
                <span className='sr-only'>Kod</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((s) => {
              const open = openId === s._id;
              const detail = details[s._id];
              return (
                <Fragment key={s._id}>
                  <tr
                    onClick={() => toggle(s._id)}
                    className='cursor-pointer [&>td]:bg-[#151515] hover:[&>td]:bg-[#1c1c1c]'>
                    <td className='px-4 py-2.5 rounded-l-lg whitespace-nowrap'>
                      <span className={`font-medium ${verdictColor(s.status)}`}>{s.status}</span>
                      <span className='ml-2 text-xs text-[#888888]'>
                        {s.passed}/{s.total}
                      </span>
                    </td>
                    {!question && (
                      <td className='px-4 py-2.5'>
                        {s.question ? (
                          <Link
                            href={`/problem/${s.question.slug}`}
                            onClick={(e) => e.stopPropagation()}
                            className='text-white hover:underline'>
                            {s.question.order}. {s.question.title}
                            <span className={`ml-2 text-xs ${DIFFICULTY_COLOR[s.question.difficulty]}`}>
                              {s.question.difficulty}
                            </span>
                          </Link>
                        ) : (
                          <span className='text-[#888888] italic'>O&apos;chirilgan masala</span>
                        )}
                      </td>
                    )}
                    <td className='px-4 py-2.5 text-[#d0d0d0]'>{LANGUAGE_LABEL[s.language]}</td>
                    <td className='px-4 py-2.5 text-[#ADADAD] whitespace-nowrap'>{formatRuntime(s.time)}</td>
                    <td className='px-4 py-2.5 text-[#ADADAD] whitespace-nowrap'>{formatMemory(s.memory)}</td>
                    <td
                      className='px-4 py-2.5 text-[#ADADAD] whitespace-nowrap'
                      title={formatDateTime(s.createdAt)}>
                      {timeAgo(s.createdAt)}
                    </td>
                    <td className='pr-3 py-2.5 rounded-r-lg text-right'>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(s._id);
                        }}
                        aria-expanded={open}
                        aria-label={open ? "Kodni yopish" : "Kodni ko'rish"}
                        className='p-1 rounded text-[#888888] cursor-pointer hover:bg-white/10 hover:text-white'>
                        <ChevronDown
                          size={16}
                          className={`transition-transform ${open ? "rotate-180" : ""}`}
                        />
                      </button>
                    </td>
                  </tr>
                  {open && detail && (
                    <tr>
                      <td
                        colSpan={columnCount}
                        className='bg-[#111111] rounded-lg'>
                        <SubmissionCode
                          detail={detail}
                          showProblemLink={!question}
                          onUseCode={onUseCode}
                        />
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {moreError && <p className='mt-2 text-center text-sm text-red-400'>{moreError}</p>}

      {nextCursor && (
        <div className='mt-3 flex justify-center'>
          <button
            onClick={loadMore}
            disabled={loadingMore}
            className='flex items-center gap-2 rounded-md bg-[#2a2a2a] px-5 py-1.5 text-sm text-white cursor-pointer hover:bg-[#3a3a3a] disabled:opacity-60 disabled:cursor-not-allowed'>
            {loadingMore && (
              <Loader2
                size={14}
                className='animate-spin'
              />
            )}
            Ko&apos;proq
          </button>
        </div>
      )}
    </div>
  );
};

export default SubmissionsTable;
