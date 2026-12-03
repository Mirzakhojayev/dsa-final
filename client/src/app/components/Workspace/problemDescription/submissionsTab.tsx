"use client";

import Link from "next/link";
import SubmissionsTable from "@/app/components/Submissions/SubmissionsTable";
import {useAuthStore} from "@/store/useAuthStore";
import type {Submission} from "@/types/submission";

type Props = {
  slug: string;
  // Changes after every Submit, so the list is fetched again.
  version: number;
  onLoadSubmission: (submission: Submission) => boolean;
};

// "Yuborishlar" tab: the user's own submissions for this problem.
const SubmissionsTab = ({slug, version, onLoadSubmission}: Props) => {
  const {token, hydrated} = useAuthStore();

  if (!hydrated) return null;

  if (!token) {
    return (
      <div className='text-sm text-[#b4b4b4]'>
        <p>Yuborishlaringizni ko&apos;rish uchun tizimga kiring.</p>
        <Link
          href={`/login?next=${encodeURIComponent(`/problem/${slug}`)}`}
          className='inline-block mt-3 px-4 py-1 rounded bg-gray-100 text-black hover:opacity-70'>
          Kirish
        </Link>
      </div>
    );
  }

  return (
    <>
      <p className='mb-1 text-xs text-[#888888]'>
        Kodni ko&apos;rish uchun yuborishni bosing. &quot;Tahrirlagichga yuklash&quot; uni muharrirga
        qo&apos;yadi.
      </p>
      <SubmissionsTable
        key={version}
        token={token}
        question={slug}
        onUseCode={onLoadSubmission}
      />
    </>
  );
};

export default SubmissionsTab;
