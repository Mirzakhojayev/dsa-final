import type {Metadata} from "next";
import Link from "next/link";
import {
  BookOpen,
  Code2,
  ListChecks,
  Map as MapIcon,
  Trophy,
  Zap,
  type LucideIcon,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {getQuestions} from "@/lib/api";

export const metadata: Metadata = {
  title: "Biz haqimizda | dsa.uz",
  description:
    "dsa.uz — ma'lumot tuzilmalari va algoritmlarni o'zbek tilida o'rganish va masalalar yechish platformasi.",
};

// The page is static; the problem count is refreshed every 5 minutes.
export const revalidate = 300;

const LANGUAGE_COUNT = 4;

type Feature = {icon: LucideIcon; title: string; text: string};

const FEATURES: Feature[] = [
  {
    icon: ListChecks,
    title: "Amaliy masalalar",
    text: "Massivlardan tortib daraxtlar va dinamik dasturlashgacha — har bir masala misollar, cheklovlar va haqiqiy testlar bilan.",
  },
  {
    icon: Code2,
    title: "Brauzerda kod yozish",
    text: "C++, Python, JavaScript yoki Java'da to'g'ridan-to'g'ri saytda yozing. Hech narsa o'rnatish shart emas.",
  },
  {
    icon: Zap,
    title: "Darhol tekshiruv",
    text: "Kodingiz serverda ishga tushiriladi va namunaviy hamda yashirin testlarda tekshiriladi. Natija bir necha soniyada.",
  },
  {
    icon: BookOpen,
    title: "Tahlil va yechimlar",
    text: "Har bir masala uchun g'oya, algoritm va murakkablik tahlili o'zbek tilida, hamda izohli Python yechim.",
  },
  {
    icon: MapIcon,
    title: "Yo'l xaritasi va maqolalar",
    text: "Mavzularni qaysi tartibda o'rganish kerakligini ko'rsatuvchi yo'l xaritasi va nazariy maqolalar.",
  },
  {
    icon: Trophy,
    title: "Natijalaringiz saqlanadi",
    text: "Yechilgan masalalar profilingizga qo'shiladi, shunda o'sishingizni kuzatib borasiz.",
  },
];

const STEPS = [
  {title: "Masala tanlang", text: "Ro'yxatdan yoki yo'l xaritasidan o'zingizga mos masalani toping."},
  {title: "Kod yozing", text: "Tilni tanlang. Kirish va chiqish kodi tayyor — siz faqat yechim funksiyasini yozasiz."},
  {title: "Ishga tushiring", text: "Kodingizni namunaviy testlarda sinab ko'ring va xatolarni tuzating."},
  {title: "Yuboring", text: "Barcha, jumladan yashirin testlardan o'tsa — masala yechilgan deb belgilanadi."},
];

const TECHNOLOGIES = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Monaco Editor",
  "Node.js",
  "Express",
  "MongoDB",
  "Judge0",
];

// Problem count for the stats row. If the API is down, the stat is simply hidden.
const getProblemCount = async () => {
  try {
    const questions = await getQuestions({}, {next: {revalidate}});
    return questions.length;
  } catch {
    return null;
  }
};

const Chip = ({children}: {children: React.ReactNode}) => (
  <div className='inline-flex bg-[#222222] text-white border border-[#2E2E2E] rounded-full px-3 py-1 text-sm mb-4'>
    {children}
  </div>
);

const About = async () => {
  const problemCount = await getProblemCount();

  const stats = [
    problemCount !== null && {value: String(problemCount), label: "ta masala"},
    {value: String(LANGUAGE_COUNT), label: "ta dasturlash tili"},
    {value: "100%", label: "bepul"},
    {value: "O'zbek", label: "tilida"},
  ].filter((s): s is {value: string; label: string} => Boolean(s));

  return (
    <div className='min-h-screen bg-primary text-white'>
      <Navbar />

      <main className='mx-auto max-w-6xl px-6'>
        {/* Hero */}
        <section className='pt-36 pb-16 text-center'>
          <Chip>Biz haqimizda</Chip>
          <h1 className='text-5xl md:text-6xl font-extrabold tracking-tight'>
            Algoritmlarni ona tilida o&apos;rganing
          </h1>
          <p className='mt-6 text-lg text-[#888888] max-w-3xl mx-auto'>
            dsa.uz — ma&apos;lumot tuzilmalari va algoritmlarni o&apos;zbek tilida, sodda va
            tushunarli tarzda o&apos;rganish uchun yaratilgan platforma. Bu yerda nazariyani
            o&apos;qibgina qolmay, uni darhol amaliy masalalarda sinab ko&apos;rasiz.
          </p>
        </section>

        {/* Stats */}
        <section className='grid grid-cols-2 md:grid-cols-4 gap-4 pb-20'>
          {stats.map((s) => (
            <div
              key={s.label}
              className='rounded-xl border border-[#2A2A2A] bg-[#141414] px-6 py-8 text-center'>
              <div className='text-4xl font-extrabold'>{s.value}</div>
              <div className='mt-1 text-sm text-[#888888]'>{s.label}</div>
            </div>
          ))}
        </section>

        {/* Why */}
        <section className='grid md:grid-cols-2 gap-12 items-center pb-24'>
          <div>
            <Chip>Nega dsa.uz?</Chip>
            <h2 className='text-4xl font-extrabold tracking-tight'>Til to&apos;siq bo&apos;lmasin</h2>
          </div>
          <div className='space-y-4 text-zinc-300'>
            <p>
              Ma&apos;lumot tuzilmalari va algoritmlar — dasturchining asosiy poydevori. Ular
              texnik intervyularda so&apos;raladi va samarali kod yozishni o&apos;rgatadi. Biroq bu
              mavzudagi deyarli barcha sifatli manbalar ingliz tilida.
            </p>
            <p>
              Bizning maqsadimiz — o&apos;zbek tilida so&apos;zlashuvchi har bir o&apos;quvchiga bu
              bilimlarni ona tilida, amaliy mashqlar bilan birga, bepul yetkazish. Murakkab
              g&apos;oyani tushunish uchun avval tilni o&apos;rganish shart bo&apos;lmasligi kerak.
            </p>
          </div>
        </section>

        {/* Features */}
        <section className='pb-24'>
          <div className='text-center mb-12'>
            <Chip>Imkoniyatlar</Chip>
            <h2 className='text-4xl font-extrabold tracking-tight'>Platformada nimalar bor</h2>
          </div>
          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-4'>
            {FEATURES.map(({icon: Icon, title, text}) => (
              <div
                key={title}
                className='rounded-xl border border-[#2A2A2A] bg-[#141414] p-6 hover:border-[#3A3A3A] transition-colors'>
                <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-[#222222]'>
                  <Icon size={20} />
                </div>
                <h3 className='mt-4 text-lg font-semibold'>{title}</h3>
                <p className='mt-2 text-sm text-[#9f9f9f] leading-relaxed'>{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className='pb-24'>
          <div className='text-center mb-12'>
            <Chip>Qanday ishlaydi</Chip>
            <h2 className='text-4xl font-extrabold tracking-tight'>To&apos;rt qadamda yechim</h2>
          </div>
          <ol className='grid md:grid-cols-4 gap-4'>
            {STEPS.map((step, idx) => (
              <li
                key={step.title}
                className='rounded-xl border border-[#2A2A2A] bg-[#141414] p-6'>
                <div className='flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-black text-sm font-bold'>
                  {idx + 1}
                </div>
                <h3 className='mt-4 font-semibold'>{step.title}</h3>
                <p className='mt-2 text-sm text-[#9f9f9f] leading-relaxed'>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Technologies */}
        <section className='pb-24 text-center'>
          <Chip>Texnologiyalar</Chip>
          <h2 className='text-4xl font-extrabold tracking-tight'>Nimalar asosida qurilgan</h2>
          <div className='mt-8 flex flex-wrap justify-center gap-3'>
            {TECHNOLOGIES.map((tech) => (
              <span
                key={tech}
                className='rounded-full border border-[#2A2A2A] bg-[#141414] px-4 py-1.5 text-sm text-zinc-300'>
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Call to action */}
        <section className='mb-24 rounded-2xl border border-[#2A2A2A] bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] px-8 py-14 text-center'>
          <h2 className='text-4xl font-extrabold tracking-tight'>Bugunoq boshlang</h2>
          <p className='mt-4 text-[#888888] max-w-xl mx-auto'>
            Birinchi masalani yechish uchun bir necha daqiqa kifoya. Ro&apos;yxatdan o&apos;tish
            bepul.
          </p>
          <div className='mt-8 flex justify-center gap-4'>
            <Link
              href='/problemset'
              className='flex items-center px-5 h-11 rounded-lg bg-gray-100 text-black font-medium hover:opacity-80'>
              Masalalarni ko&apos;rish
            </Link>
            <Link
              href='/roadmap'
              className='flex items-center px-5 h-11 rounded-lg border border-[#888888] text-white hover:opacity-80'>
              Yo&apos;l xaritasi
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
