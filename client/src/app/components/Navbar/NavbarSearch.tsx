"use client";

import {useEffect, useRef, useState} from "react";
import {useRouter} from "next/navigation";
import {Search} from "lucide-react";
import {getQuestions} from "@/lib/api";
import {matchesQuery} from "@/lib/search";
import type {Difficulty, QuestionListItem} from "@/types/question";

const MAX_RESULTS = 8;

const difficultyColor: Record<Difficulty, string> = {
  Easy: "text-green-500",
  Medium: "text-yellow-500",
  Hard: "text-red-500",
};

// The problem list is small, so it's loaded once (on first focus) and searched in the browser.
// Shared across Navbar instances so moving between pages doesn't refetch it.
let questionsPromise: Promise<QuestionListItem[]> | null = null;
const loadQuestions = () => {
  questionsPromise ??= getQuestions().catch((err) => {
    questionsPromise = null; // allow a retry on next focus
    throw err;
  });
  return questionsPromise;
};

const NavbarSearch = () => {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [questions, setQuestions] = useState<QuestionListItem[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const results = questions
    ? questions.filter((q) => matchesQuery(q, query)).slice(0, MAX_RESULTS)
    : [];

  const onFocus = () => {
    setOpen(true);
    if (questions) return;
    setFailed(false);
    loadQuestions()
      .then(setQuestions)
      .catch(() => setFailed(true));
  };

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  const close = () => {
    setOpen(false);
    setHighlighted(-1);
  };

  const goToProblem = (slug: string) => {
    close();
    setQuery("");
    router.push(`/problem/${slug}`);
  };

  // Enter without a highlighted result: show all matches in the problem table.
  const goToResults = () => {
    const q = query.trim();
    if (!q) return;
    close();
    router.push(`/problemset?q=${encodeURIComponent(q)}`);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setHighlighted((h) => Math.min(h + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlighted((h) => Math.max(h - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (highlighted >= 0 && results[highlighted]) goToProblem(results[highlighted].slug);
      else goToResults();
    } else if (e.key === "Escape") {
      close();
      e.currentTarget.blur();
    }
  };

  const showDropdown = open && query.trim() !== "";

  return (
    <div
      ref={containerRef}
      className='relative flex h-min w-[240px]'>
      <Search className='absolute left-[10px] top-1/2 mr-2 h-5 w-5 -translate-y-1/2 transform pointer-events-none' />
      <input
        className='w-full rounded-lg border border-border-primary h-8 bg-black p-2 pl-9 placeholder-gray-500 focus:border-transparent focus:outline-none'
        type='search'
        placeholder='Masala qidirish...'
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setHighlighted(-1);
          setOpen(true);
        }}
        onFocus={onFocus}
        onKeyDown={onKeyDown}
        role='combobox'
        aria-expanded={showDropdown}
        aria-controls='navbar-search-results'
        aria-autocomplete='list'
      />

      {showDropdown && (
        <div
          id='navbar-search-results'
          role='listbox'
          className='absolute left-0 top-10 z-50 w-[320px] rounded-xl border border-[#2A2A2A] bg-[#141414] p-1 shadow-xl'>
          {failed && (
            <p className='px-3 py-2 text-sm text-red-400'>Masalalarni yuklab bo&apos;lmadi.</p>
          )}
          {!failed && !questions && (
            <p className='px-3 py-2 text-sm text-[#888888]'>Yuklanmoqda...</p>
          )}
          {questions && results.length === 0 && (
            <p className='px-3 py-2 text-sm text-[#888888]'>Hech narsa topilmadi.</p>
          )}
          {results.map((q, idx) => (
            <button
              key={q.slug}
              role='option'
              aria-selected={idx === highlighted}
              onMouseEnter={() => setHighlighted(idx)}
              onClick={() => goToProblem(q.slug)}
              className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm cursor-pointer ${
                idx === highlighted ? "bg-white/10" : ""
              }`}>
              <span className='truncate'>
                {q.order}. {q.title}
              </span>
              <span className={`shrink-0 text-xs ${difficultyColor[q.difficulty]}`}>
                {q.difficulty}
              </span>
            </button>
          ))}
          {questions && results.length > 0 && (
            <button
              onClick={goToResults}
              className='w-full rounded-lg px-3 py-2 text-left text-xs text-[#888888] cursor-pointer hover:bg-white/5'>
              Barcha natijalar &rarr;
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default NavbarSearch;
