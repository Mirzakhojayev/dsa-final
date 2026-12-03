import type { Language } from "@/store/useLanguageStore";
import type { Difficulty } from "@/types/question";
import type { Verdict } from "@/types/run";

export const DIFFICULTY_COLOR: Record<Difficulty, string> = {
  Easy: "text-green-500",
  Medium: "text-yellow-500",
  Hard: "text-red-500",
};

export const DIFFICULTY_BAR: Record<Difficulty, string> = {
  Easy: "bg-green-500",
  Medium: "bg-yellow-500",
  Hard: "bg-red-500",
};

export const verdictColor = (verdict: Verdict) =>
  verdict === "Accepted" ? "text-green-500" : "text-red-500";

export const LANGUAGE_LABEL: Record<Language, string> = {
  Cpp: "C++",
  Python: "Python",
  JavaScript: "JavaScript",
  Java: "Java",
};

// Judge0 reports seconds and KB.
export const formatRuntime = (seconds: number | null) =>
  seconds == null ? "—" : `${Math.round(seconds * 1000)} ms`;

export const formatMemory = (kb: number | null) =>
  kb == null ? "—" : `${(kb / 1024).toFixed(1)} MB`;

const MONTHS = [
  "yanvar", "fevral", "mart", "aprel", "may", "iyun",
  "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr",
];

const pad = (n: number) => String(n).padStart(2, "0");

// "2026-12-03T09:05:00Z" -> "03.12.2026 14:05" (local time)
export const formatDateTime = (iso: string) => {
  const d = new Date(iso);
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(
    d.getMinutes()
  )}`;
};

// "2026-12-03..." -> "2026-yil dekabr"
export const formatMonthYear = (iso: string) => {
  const d = new Date(iso);
  return `${d.getFullYear()}-yil ${MONTHS[d.getMonth()]}`;
};

// "hozirgina", "5 daqiqa oldin", "3 soat oldin", "2 kun oldin", then the date.
export const timeAgo = (iso: string, now = Date.now()) => {
  const minutes = Math.floor((now - new Date(iso).getTime()) / 60000);
  if (minutes < 1) return "hozirgina";
  if (minutes < 60) return `${minutes} daqiqa oldin`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} soat oldin`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} kun oldin`;
  return formatDateTime(iso).slice(0, 10);
};
