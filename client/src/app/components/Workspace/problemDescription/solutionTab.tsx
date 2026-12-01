"use client";
import {Check, Copy, EyeOff} from "lucide-react";
import React, {useState} from "react";

type Props = {
  solution?: {language: string; code: string};
  // Users who already solved the problem see the solution right away.
  solved: boolean;
};

const SolutionTab = ({solution, solved}: Props) => {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!solution?.code) {
    return (
      <p className='text-sm text-[#888888]'>Bu masala uchun yechim hali qo&apos;shilmagan.</p>
    );
  }

  if (!revealed && !solved) {
    return (
      <div className='flex flex-col items-center text-center rounded-xl border border-[#3a3a3a] bg-[#1c1c1c] px-6 py-10'>
        <EyeOff
          size={28}
          className='text-[#888888]'
        />
        <p className='mt-3 text-white font-medium'>Avval o&apos;zingiz urinib ko&apos;ring!</p>
        <p className='mt-1 text-sm text-[#888888] max-w-sm'>
          Masalani mustaqil yechish eng yaxshi o&apos;rganish usuli. Qiyin bo&apos;lsa, avval
          &quot;Editorial&quot; bo&apos;limidagi g&apos;oyani o&apos;qib chiqing.
        </p>
        <button
          onClick={() => setRevealed(true)}
          className='mt-5 px-4 py-1.5 rounded-lg bg-gray-100 text-black text-sm font-medium cursor-pointer hover:opacity-80'>
          Yechimni ko&apos;rsatish
        </button>
      </div>
    );
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(solution.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard not available (e.g. insecure context): the code can still be selected by hand.
    }
  };

  return (
    <div className='rounded-xl border border-[#3a3a3a] overflow-hidden'>
      <div className='flex items-center justify-between px-3 py-1.5 bg-[#333333] text-xs text-[#b4b4b4]'>
        <span>{solution.language}</span>
        <button
          onClick={copy}
          className='flex items-center gap-1 rounded px-2 py-0.5 cursor-pointer hover:bg-[#444444]'>
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Nusxalandi" : "Nusxalash"}
        </button>
      </div>
      <pre className='bg-[#1c1c1c] px-4 py-3 text-[13px] leading-relaxed font-mono text-[#e6e6e6] overflow-x-auto'>
        {solution.code}
      </pre>
    </div>
  );
};

export default SolutionTab;
