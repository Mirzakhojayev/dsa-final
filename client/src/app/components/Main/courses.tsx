import React from "react";
import Link from "next/link";
import { Sigma, Ruler, Calculator, Braces, Server } from "lucide-react";

type Course = {
  name: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  // Where the card leads. No href = no content yet ("Tez orada").
  href?: string;
};

// Article categories are linked by their section id on /read (see lib/slug.ts).
const data: Course[] = [
  { name: "Mathematics", Icon: Sigma, href: "/read#math" },
  { name: "Geometry", Icon: Ruler, href: "/read#geometry" },
  { name: "Calculus", Icon: Calculator, href: "/read#calculus" },
  { name: "DS&A", Icon: Braces, href: "/roadmap" },
  { name: "Information Technologies", Icon: Server },
];

const accents = [
  { from: "from-fuchsia-500/20", to: "to-purple-500/10" },
  { from: "from-emerald-500/20", to: "to-teal-500/10" },
  { from: "from-amber-500/20", to: "to-orange-500/10" },
  { from: "from-sky-500/20", to: "to-indigo-500/10" },
  { from: "from-rose-500/20", to: "to-pink-500/10" },
];

const Courses = () => {
  return (
    <div className="max-w-7xl mx-auto mt-10">
      <h1 className="text-4xl font-bold">Kurslar</h1>
      <div className="grid grid-cols-5 gap-6 my-4">
        {data.map(({ name, Icon, href }, i) => {
          const accent = accents[i % accents.length];
          const card = (
            <div
              className={`relative h-64 rounded-3xl border border-[#2A2A2A] bg-[#141414] p-6 overflow-hidden group transition-all duration-300 ${
                href
                  ? "cursor-pointer hover:border-[#444444] hover:bg-[#1E1E1E] hover:scale-[1.02] hover:-translate-y-1"
                  : "opacity-60"
              }`}
            >
              <div className="text-xl font-extrabold text-white drop-shadow-sm">{name}</div>
              {!href && (
                <span className="mt-2 inline-block rounded-full bg-[#222222] px-2.5 py-0.5 text-xs text-[#888888]">
                  Tez orada
                </span>
              )}

              <div className={`absolute -top-10 -right-10 h-44 w-44 rounded-full blur-2xl opacity-50 bg-gradient-to-br ${accent.from} ${accent.to}`} />

              <div className="absolute bottom-5 right-5 h-28 w-28 rounded-2xl bg-[#1E1E1E] border border-[#444444] backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.35)] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#4A4A4A] to-transparent opacity-70" />
                <Icon className="h-16 w-16 text-[#FFFFFF] drop-shadow-[0_0_12px_rgba(0,0,0,0.45)]" />
              </div>

              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.08),transparent_40%)] opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          );

          return href ? (
            <Link key={name} href={href}>
              {card}
            </Link>
          ) : (
            <div key={name}>{card}</div>
          );
        })}
      </div>
    </div>
  );
};

export default Courses;
