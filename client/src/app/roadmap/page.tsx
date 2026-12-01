import type {Metadata} from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import RoadmapView from "./roadmapView";
import {getQuestions} from "@/lib/api";

export const metadata: Metadata = {
  title: "Yo'l xaritasi | dsa.uz",
  description:
    "Ma'lumot tuzilmalari va algoritmlarni qaysi tartibda o'rganish kerak: mavzular va ularga oid masalalar.",
};

// The problem list is refreshed every 5 minutes; solved status is added in the browser.
export const revalidate = 300;

const loadQuestions = async () => {
  try {
    return await getQuestions({}, {next: {revalidate}});
  } catch {
    return null;
  }
};

const Roadmap = async () => {
  const questions = await loadQuestions();

  return (
    <div className='min-h-screen bg-[#0A0A0A] text-white'>
      <Navbar />

      <div className='max-w-7xl mx-auto px-6 pt-36 pb-20'>
        <div className='text-center mb-16'>
          <h1 className='text-5xl font-bold text-white mb-4'>
            Ma&apos;lumot Tuzilmalari va Algoritmlar Yo&apos;l Xaritasi
          </h1>
          <p className='text-lg text-[#888888] max-w-3xl mx-auto'>
            Har bir ma&apos;lumot tuzilmasi va algoritmni bosqichma-bosqich o&apos;rganing.
            Mavzular oddiydan murakkabga qarab tartiblangan — har biridagi masalalarni yechib,
            keyingisiga o&apos;ting.
          </p>
        </div>

        <RoadmapView questions={questions} />
      </div>

      <Footer />
    </div>
  );
};

export default Roadmap;
