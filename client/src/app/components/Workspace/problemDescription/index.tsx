"use client";
import {
  BookOpenText,
  CheckCircle,
  History,
  Lightbulb,
  NotebookText,
  type LucideIcon,
} from "lucide-react";
import React, {useState} from "react";
import {useAuthStore} from "@/store/useAuthStore";
import type {Difficulty, Question} from "@/types/question";
import RichText from "@/app/components/RichText";
import SolutionTab from "./solutionTab";
import SubmissionsTab from "./submissionsTab";
import type {Submission} from "@/types/submission";

const difficultyColor: Record<Difficulty, string> = {
  Easy: "text-green-500",
  Medium: "text-yellow-500",
  Hard: "text-red-500",
};

type Tab = "description" | "editorial" | "solution" | "submissions";

const TABS: {id: Tab; label: string; icon: LucideIcon}[] = [
  {id: "description", label: "Description", icon: NotebookText},
  {id: "editorial", label: "Editorial", icon: BookOpenText},
  {id: "solution", label: "Solution", icon: Lightbulb},
  {id: "submissions", label: "Yuborishlar", icon: History},
];

type Props = {
  question: Question;
  // Bumped after each Submit so the submissions tab reloads.
  submissionsVersion: number;
  // Puts a submission's code into the editor; false if the user cancelled.
  onLoadSubmission: (submission: Submission) => boolean;
};

const ProblemDescription = ({question, submissionsVersion, onLoadSubmission}: Props) => {
  const [tab, setTab] = useState<Tab>("description");
  const solved = useAuthStore(
    (s) => s.user?.solvedQuestions.includes(question._id) ?? false
  );

  return (
    <div className='h-screen bg-[#262626] m-1 rounded-xl'>
      {/* Header: tabs */}
      <div
        role='tablist'
        className='flex gap-2 items-center px-2 py-1 bg-[#333333] text-[#b4b4b4] text-sm rounded-t-xl'>
        {TABS.map(({id, label, icon: Icon}, idx) => (
          <React.Fragment key={id}>
            {idx > 0 && <div className='w-[2px] self-center h-5 bg-[#888888]'></div>}
            <button
              role='tab'
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`flex gap-1 items-center cursor-pointer px-2 py-1 rounded ${
                tab === id ? "bg-[#444444] text-white" : "hover:bg-[#444444]"
              }`}>
              <Icon size={18} />
              <span>{label}</span>
            </button>
          </React.Fragment>
        ))}
      </div>

      <div className='flex px-0 py-4 h-[calc(100vh-94px)] overflow-y-auto custom-scrollbar'>
        <div className='px-5 w-full'>
          {/* Problem heading (shown on every tab) */}
          <div className='flex space-x-4'>
            <div className='flex-1 mr-2 text-lg text-white font-medium'>
              {question.order}. {question.title}
            </div>
          </div>
          <div className='flex items-center mt-3'>
            <div
              className={`${
                difficultyColor[question.difficulty]
              } bg-[#333333] inline-block rounded-[21px] bg-opacity-[.15] px-2.5 py-1 text-xs font-medium capitalize`}>
              {question.difficulty}
            </div>
            <div className='bg-[#333333] text-[#b4b4b4] inline-block rounded-[21px] px-2.5 py-1 ml-2 text-xs font-medium'>
              {question.category}
            </div>
            {solved && (
              <div
                className='flex items-center gap-1 rounded p-[3px] ml-4 text-sm text-green-500'
                title='Siz bu masalani yechgansiz'>
                <CheckCircle size={20} />
                <span>Yechilgan</span>
              </div>
            )}
          </div>

          {tab === "description" && <DescriptionTab question={question} />}

          {tab === "editorial" && (
            <div className='pb-6'>
              {question.editorial ? (
                <RichText text={question.editorial} />
              ) : (
                <p className='mt-4 text-sm text-[#888888]'>
                  Bu masala uchun tahlil hali yozilmagan.
                </p>
              )}
            </div>
          )}

          {tab === "solution" && (
            <div className='mt-4 pb-6'>
              <SolutionTab
                solution={question.solution}
                solved={solved}
              />
            </div>
          )}

          {tab === "submissions" && (
            <div className='mt-4 pb-6'>
              <SubmissionsTab
                slug={question.slug}
                version={submissionsVersion}
                onLoadSubmission={onLoadSubmission}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const DescriptionTab = ({question}: {question: Question}) => (
  <div className='w-full'>
    {/* Problem statement */}
    <RichText text={question.description} />

    {/* Examples */}
    {question.examples.length > 0 && (
      <div className='mt-4'>
        {question.examples.map((example, idx) => (
          <div key={idx}>
            <p className='font-medium text-white'>Example {idx + 1}:</p>
            <div className='example-card'>
              <pre>
                <strong className='text-white'>Input: </strong>
                {example.input}
                <br />
                <strong className='text-white'>Output: </strong>
                {example.output}
                {example.explanation && (
                  <>
                    <br />
                    <strong className='text-white'>Explanation: </strong>
                    {example.explanation}
                  </>
                )}
              </pre>
            </div>
          </div>
        ))}
      </div>
    )}

    {/* Constraints */}
    {question.constraints.length > 0 && (
      <div className='my-5'>
        <div className='text-white font-bold text-lg'>Constraints:</div>
        <ul className='text-sm text-[#b4b4b4] ml-5 list-disc'>
          {question.constraints.map((constraint, idx) => (
            <li
              key={idx}
              className='mt-2'>
              <code>{constraint}</code>
            </li>
          ))}
        </ul>
      </div>
    )}

    {/* Test cases (only visible ones are sent by the API) */}
    {question.testCases.length > 0 && (
      <>
        <div className='flex items-center mt-1 text-white font-bold text-lg'>
          Testcases:
        </div>
        <div className='flex flex-col my-1 pb-4'>
          {question.testCases.map((testCase, idx) => (
            <div key={idx}>
              <div className='flex items-center py-1 text-white font-medium'>
                <span>Case {idx + 1}:</span>
              </div>
              <div className='example-card my-1'>
                <p className='text-sm font-medium text-white'>Input:</p>
                <pre className='font-mono'>{testCase.input}</pre>
                <p className='text-sm font-medium text-white mt-2'>Output:</p>
                <pre className='font-mono'>{testCase.output}</pre>
              </div>
            </div>
          ))}
        </div>
      </>
    )}
  </div>
);

export default ProblemDescription;
