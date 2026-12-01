"use client";

import Link from "next/link";
import {CheckCircle, Clock} from "lucide-react";
import {useAuthStore} from "@/store/useAuthStore";
import type {Difficulty, QuestionListItem} from "@/types/question";
import {TOPICS, type Topic} from "./topics";

const difficultyColor: Record<Difficulty, string> = {
  Easy: "text-green-500",
  Medium: "text-yellow-500",
  Hard: "text-red-500",
};

type Section = Topic & {problems: QuestionListItem[]};

// Attach each problem to the first topic that lists its category.
// Problems whose category isn't on the roadmap go into an "other" section.
const buildSections = (questions: QuestionListItem[]): Section[] => {
  const byCategory = new Map<string, QuestionListItem[]>();
  for (const q of questions) {
    const key = q.category.toLowerCase();
    byCategory.set(key, [...(byCategory.get(key) ?? []), q]);
  }

  const sections: Section[] = TOPICS.map((topic) => {
    const problems = topic.categories.flatMap((c) => {
      const key = c.toLowerCase();
      const found = byCategory.get(key) ?? [];
      byCategory.delete(key);
      return found;
    });
    return {...topic, problems: problems.sort((a, b) => a.order - b.order)};
  });

  const leftovers = [...byCategory.values()].flat().sort((a, b) => a.order - b.order);
  if (leftovers.length > 0) {
    sections.push({
      id: "other",
      title: "Boshqa masalalar",
      description: "Yo'l xaritasidagi mavzularga hali kiritilmagan masalalar.",
      categories: [],
      problems: leftovers,
    });
  }
  return sections;
};

const ProgressBar = ({done, total}: {done: number; total: number}) => (
  <div className='h-1.5 w-full rounded-full bg-[#2a2a2a] overflow-hidden'>
    <div
      className='h-full rounded-full bg-green-500 transition-all'
      style={{width: `${total ? (done / total) * 100 : 0}%`}}
    />
  </div>
);

type Props = {
  // null = the problem list couldn't be loaded.
  questions: QuestionListItem[] | null;
};

const RoadmapView = ({questions}: Props) => {
  const user = useAuthStore((s) => s.user);
  const solved = new Set(user?.solvedQuestions ?? []);
  const sections = buildSections(questions ?? []);

  const total = questions?.length ?? 0;
  const solvedTotal = questions?.filter((q) => solved.has(q._id)).length ?? 0;

  return (
    <div className='max-w-3xl mx-auto'>
      {questions === null && (
        <p className='mb-8 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400'>
          Masalalarni yuklab bo&apos;lmadi. Mavzular ro&apos;yxati quyida, masalalar esa server
          ishga tushgach ko&apos;rinadi.
        </p>
      )}

      {/* Overall progress (logged-in users only) */}
      {user && total > 0 && (
        <div className='mb-12 rounded-xl border border-[#2A2A2A] bg-[#141414] p-5'>
          <div className='flex items-baseline justify-between mb-3'>
            <span className='font-semibold'>Umumiy natijangiz</span>
            <span className='text-sm text-[#888888]'>
              {solvedTotal} / {total} masala yechildi
            </span>
          </div>
          <ProgressBar
            done={solvedTotal}
            total={total}
          />
        </div>
      )}

      {/* Timeline */}
      <ol className='relative'>
        {sections.map((section, idx) => {
          const comingSoon = section.problems.length === 0;
          const done = section.problems.filter((p) => solved.has(p._id)).length;
          const complete = !comingSoon && done === section.problems.length;
          const isLast = idx === sections.length - 1;

          return (
            <li
              key={section.id}
              id={section.id}
              className='relative pl-14 pb-10'>
              {/* Connector line */}
              {!isLast && (
                <div className='absolute left-[19px] top-10 bottom-0 w-px bg-[#2E2E2E]' />
              )}
              {/* Step number */}
              <div
                className={`absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border text-sm font-bold ${
                  complete
                    ? "border-green-500 bg-green-500/15 text-green-400"
                    : comingSoon
                    ? "border-[#2E2E2E] bg-[#141414] text-[#555555]"
                    : "border-[#3A3A3A] bg-[#1c1c1c] text-white"
                }`}>
                {complete ? <CheckCircle size={18} /> : idx + 1}
              </div>

              <div
                className={`rounded-xl border p-5 ${
                  comingSoon ? "border-[#1f1f1f] bg-[#0f0f0f]" : "border-[#2A2A2A] bg-[#141414]"
                }`}>
                <div className='flex items-start justify-between gap-4'>
                  <h2 className={`text-xl font-semibold ${comingSoon ? "text-[#777777]" : ""}`}>
                    {section.title}
                  </h2>
                  {comingSoon ? (
                    <span className='flex shrink-0 items-center gap-1 rounded-full bg-[#1c1c1c] px-2.5 py-0.5 text-xs text-[#888888]'>
                      <Clock size={12} />
                      Tez orada
                    </span>
                  ) : (
                    <span className='shrink-0 text-xs text-[#888888]'>
                      {section.problems.length} ta masala
                    </span>
                  )}
                </div>
                <p className={`mt-2 text-sm leading-relaxed ${comingSoon ? "text-[#666666]" : "text-[#9f9f9f]"}`}>
                  {section.description}
                </p>

                {!comingSoon && (
                  <>
                    {user && (
                      <div className='mt-4 flex items-center gap-3'>
                        <ProgressBar
                          done={done}
                          total={section.problems.length}
                        />
                        <span className='shrink-0 text-xs text-[#888888]'>
                          {done} / {section.problems.length} yechildi
                        </span>
                      </div>
                    )}

                    <ul className='mt-4 space-y-1'>
                      {section.problems.map((p) => (
                        <li key={p.slug}>
                          <Link
                            href={`/problem/${p.slug}`}
                            className='flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm hover:bg-white/5'>
                            <span className='flex items-center gap-2'>
                              {solved.has(p._id) ? (
                                <CheckCircle
                                  size={16}
                                  className='text-green-500 shrink-0'
                                  aria-label='Yechilgan'
                                />
                              ) : (
                                <span className='h-4 w-4 shrink-0 rounded-full border border-[#444444]' />
                              )}
                              {p.order}. {p.title}
                            </span>
                            <span className={`shrink-0 text-xs ${difficultyColor[p.difficulty]}`}>
                              {p.difficulty}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default RoadmapView;
