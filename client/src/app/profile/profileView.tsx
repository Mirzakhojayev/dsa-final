"use client";

import {useCallback, useEffect, useState, type ReactNode} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {CheckCircle, Loader2} from "lucide-react";
import Navbar from "../components/Navbar";
import SubmissionsTable from "../components/Submissions/SubmissionsTable";
import {getMyStats} from "@/lib/api";
import {DIFFICULTY_BAR, DIFFICULTY_COLOR, formatMonthYear} from "@/lib/format";
import {useAuthStore} from "@/store/useAuthStore";
import type {Difficulty} from "@/types/question";
import type {UserStats} from "@/types/submission";

const DIFFICULTIES: Difficulty[] = ["Easy", "Medium", "Hard"];

const percent = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0);

const Bar = ({value, color}: {value: number; color: string}) => (
  <div className='h-2 w-full rounded-full bg-[#2a2a2a] overflow-hidden'>
    <div
      className={`h-full rounded-full ${color}`}
      style={{width: `${value}%`}}
    />
  </div>
);

const Card = ({className = "", children}: {className?: string; children: ReactNode}) => (
  <div className={`rounded-xl border border-[#2A2A2A] bg-[#141414] p-5 ${className}`}>{children}</div>
);

const SectionTitle = ({children}: {children: ReactNode}) => (
  <h2 className='mb-3 text-lg font-semibold'>{children}</h2>
);

const StatsCards = ({stats}: {stats: UserStats}) => {
  const {solved, total, submissions} = stats;
  return (
    <div className='grid gap-4 md:grid-cols-3'>
      <Card className='md:col-span-2'>
        <p className='text-sm text-[#888888]'>Yechilgan masalalar</p>
        <p className='mt-1 text-3xl font-semibold'>
          {solved.all}
          <span className='text-lg text-[#888888]'> / {total.all}</span>
        </p>
        <div className='mt-3'>
          <Bar
            value={percent(solved.all, total.all)}
            color='bg-white'
          />
        </div>
        <div className='mt-5 space-y-3'>
          {DIFFICULTIES.map((d) => (
            <div
              key={d}
              className='grid grid-cols-[70px_1fr_60px] items-center gap-3 text-sm'>
              <span className={DIFFICULTY_COLOR[d]}>{d}</span>
              <Bar
                value={percent(solved[d], total[d])}
                color={DIFFICULTY_BAR[d]}
              />
              <span className='text-right text-[#ADADAD]'>
                {solved[d]} / {total[d]}
              </span>
            </div>
          ))}
        </div>
      </Card>

      <div className='grid gap-4'>
        <Card>
          <p className='text-sm text-[#888888]'>Yuborishlar</p>
          <p className='mt-1 text-3xl font-semibold'>{submissions.count}</p>
          <p className='mt-1 text-xs text-[#888888]'>{submissions.accepted} tasi qabul qilingan</p>
        </Card>
        <Card>
          <p className='text-sm text-[#888888]'>Qabul qilinish darajasi</p>
          <p className='mt-1 text-3xl font-semibold'>
            {submissions.acceptanceRate == null ? "—" : `${submissions.acceptanceRate}%`}
          </p>
        </Card>
      </div>
    </div>
  );
};

const SolvedList = ({stats}: {stats: UserStats}) => {
  if (stats.solvedQuestions.length === 0) {
    return (
      <Card>
        <p className='text-[#ADADAD]'>Hali birorta masala yechilmagan.</p>
        <Link
          href='/problemset'
          className='inline-block mt-3 px-4 py-1 rounded bg-gray-100 text-black hover:opacity-70'>
          Masalalarni ko&apos;rish
        </Link>
      </Card>
    );
  }

  return (
    <ul className='grid gap-2 sm:grid-cols-2'>
      {stats.solvedQuestions.map((q) => (
        <li key={q._id}>
          <Link
            href={`/problem/${q.slug}`}
            className='flex items-center gap-3 rounded-lg bg-[#151515] px-4 py-2.5 hover:bg-[#1c1c1c]'>
            <CheckCircle
              size={18}
              className='shrink-0 text-green-500'
            />
            <span className='flex-1 truncate font-medium'>
              {q.order}. {q.title}
            </span>
            <span className={`text-xs ${DIFFICULTY_COLOR[q.difficulty]}`}>{q.difficulty}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

const ProfileView = () => {
  const router = useRouter();
  const {user, token, hydrated} = useAuthStore();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [statsError, setStatsError] = useState<string | null>(null);

  // Only for logged-in users.
  useEffect(() => {
    if (hydrated && !token) router.replace(`/login?next=${encodeURIComponent("/profile")}`);
  }, [hydrated, token, router]);

  const loadStats = useCallback(
    (signal?: AbortSignal) => {
      if (!token) return;
      setStatsError(null);
      getMyStats(token, {signal})
        .then(setStats)
        .catch((err: Error) => {
          if (!signal?.aborted) setStatsError(err.message);
        });
    },
    [token]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadStats(controller.signal);
    return () => controller.abort();
  }, [loadStats]);

  if (!hydrated || !user || !token) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#000000] to-[#0F0F0F]'>
        <Navbar />
        <div className='flex justify-center pt-40 text-[#888888]'>
          <Loader2 className='animate-spin' />
        </div>
      </div>
    );
  }

  const initials = `${user.firstName[0] ?? ""}${user.lastName[0] ?? ""}`.toUpperCase();

  return (
    <div className='min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#000000] to-[#0F0F0F] text-white'>
      <Navbar />
      <main className='mx-auto max-w-5xl px-6 pt-28 pb-16 space-y-10'>
        {/* Header */}
        <section className='flex items-center gap-5'>
          <div className='flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gray-100 text-2xl font-bold text-black'>
            {initials}
          </div>
          <div className='min-w-0'>
            <h1 className='text-2xl font-semibold'>
              {user.firstName} {user.lastName}
            </h1>
            <p className='truncate text-sm text-[#888888]'>{user.email}</p>
            <div className='mt-2 flex flex-wrap items-center gap-2 text-xs text-[#888888]'>
              <span>A&apos;zo bo&apos;lgan: {formatMonthYear(user.createdAt)}</span>
              {user.role === "admin" && (
                <span className='rounded-full bg-purple-500/20 px-2 py-0.5 text-purple-300'>Admin</span>
              )}
            </div>
          </div>
        </section>

        {/* Stats + solved list */}
        {statsError ? (
          <Card>
            <p className='text-red-400'>Statistikani yuklashda xatolik yuz berdi: {statsError}</p>
            <button
              onClick={() => loadStats()}
              className='mt-3 px-4 py-1 rounded bg-gray-100 text-black cursor-pointer hover:opacity-70'>
              Qayta urinish
            </button>
          </Card>
        ) : !stats ? (
          <div className='grid gap-4 md:grid-cols-3'>
            <div className='h-56 rounded-xl bg-[#151515] animate-pulse md:col-span-2' />
            <div className='h-56 rounded-xl bg-[#151515] animate-pulse' />
          </div>
        ) : (
          <>
            <section>
              <SectionTitle>Statistika</SectionTitle>
              <StatsCards stats={stats} />
            </section>
            <section>
              <SectionTitle>Yechilgan masalalar ({stats.solved.all})</SectionTitle>
              <SolvedList stats={stats} />
            </section>
          </>
        )}

        {/* Submissions */}
        <section>
          <SectionTitle>Yuborishlar tarixi</SectionTitle>
          <SubmissionsTable token={token} />
        </section>
      </main>
    </div>
  );
};

export default ProfileView;
