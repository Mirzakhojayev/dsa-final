"use client";

import {
  ChevronLeft,
  ChevronRight,
  ListCollapse,
} from "lucide-react";
import Link from "next/link";
import Timer from "../Timer";
import UserMenu from "../Navbar/UserMenu";
import type {QuestionLink} from "@/types/question";

type Props = {
  prev?: QuestionLink | null;
  next?: QuestionLink | null;
};

const arrowClass = "flex items-center justify-center rounded h-8 w-8";
const arrowIconClass = "h-6 w-6 text-[#888888] rounded";

// Link to a neighbouring problem, or a greyed-out arrow at either end of the list.
const ProblemArrow = ({
  target,
  direction,
}: {
  target: QuestionLink | null | undefined;
  direction: "prev" | "next";
}) => {
  const Icon = direction === "prev" ? ChevronLeft : ChevronRight;
  const label = direction === "prev" ? "Oldingi masala" : "Keyingi masala";

  if (!target) {
    return (
      <span
        className={`${arrowClass} opacity-30 cursor-not-allowed`}
        aria-disabled='true'
        title={label}>
        <Icon className={arrowIconClass} />
      </span>
    );
  }

  return (
    <Link
      href={`/problem/${target.slug}`}
      className={`${arrowClass} cursor-pointer`}
      aria-label={`${label}: ${target.order}. ${target.title}`}
      title={`${label}: ${target.order}. ${target.title}`}>
      <Icon className={`${arrowIconClass} hover:bg-[#888888]/[0.4]`} />
    </Link>
  );
};

const Topbar = ({prev, next}: Props) => {
  return (
    <div className='flex items-center justify-between w-full text-white pr-6'>
      <div className='flex items-center justify-between w-full text-white py-3 px-3 max-w-3xl'>
        <div className='flex'>
          <h1
            className='ml-4 text-2xl font-extrabold text-gray-100 cursor-pointer'
            onClick={() => (window.location.href = "/")}>
            DSA
          </h1>
          <div className='w-px self-center h-5 bg-[#888888]/[0.5] mx-4 rounded' />
          <div className='flex items-center gap-1 flex-1 justify-center'>
            <Link
              href='/problemset'
              className='flex items-center gap-2 font-medium max-w-[170px] cursor-pointer hover:opacity-70'>
              <div>
                <ListCollapse className='h-5 w-5 text-[#888888] rounded' />
              </div>
              <p>Problems List</p>
            </Link>
            <ProblemArrow
              target={prev}
              direction='prev'
            />
            <ProblemArrow
              target={next}
              direction='next'
            />
          </div>
        </div>
        <Timer />
      </div>
      <UserMenu />
    </div>
  );
};

export default Topbar;
