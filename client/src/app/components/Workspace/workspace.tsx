"use client";
import {useRef, useState} from "react";
import Split from "react-split";
import ProblemDescription from "./problemDescription";
import Playground, {type PlaygroundHandle} from "./Playground/playground";
import type {Question} from "@/types/question";
import type {Submission} from "@/types/submission";

type Props = {
  question: Question;
};

const Workspace = ({question}: Props) => {
  const playgroundRef = useRef<PlaygroundHandle>(null);
  // Bumped after each Submit so the "Yuborishlar" tab reloads its list.
  const [submitCount, setSubmitCount] = useState(0);

  const loadSubmission = (submission: Submission) =>
    playgroundRef.current?.loadCode(submission.language, submission.code) ?? false;

  return (
    <div className='w-full h-[100vh]'>
      <Split
        style={{display: "flex", width: "100%", height: "100%"}}
        sizes={[45, 55]}
        minSize={0}
        expandToMin={false}
        gutterSize={5}
        gutterAlign='center'
        snapOffset={30}
        dragInterval={1}
        direction='horizontal'
        cursor='col-resize'>
        <div style={{width: "100%", height: "100%"}}>
          {/* key: reset the open tab (and a revealed solution) on another problem */}
          <ProblemDescription
            key={question.slug}
            question={question}
            submissionsVersion={submitCount}
            onLoadSubmission={loadSubmission}
          />
        </div>
        <div style={{width: "100%", height: "100%"}}>
          {/* key: start with fresh editor state when navigating to another problem */}
          <Playground
            key={question.slug}
            ref={playgroundRef}
            question={question}
            onSubmitted={() => setSubmitCount((c) => c + 1)}
          />
        </div>
      </Split>
    </div>
  );
};

export default Workspace;
