"use client";
import { useRef, useState } from "react";
import type { Question as Q, Rule, Scheme } from "@/lib/schemas";
import { evaluate, type Answers } from "@/lib/eligibility";
import Question from "./Question";
import Results from "./Results";

// Answers live only in this component's state. Nothing is stored or sent anywhere.
export default function Checker({ questions, rules, schemes }: { questions: Q[]; rules: Rule[]; schemes: Scheme[] }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const top = useRef<HTMLDivElement>(null);
  const done = step === questions.length;
  const q = questions[step];

  const go = (n: number) => {
    setStep(n);
    top.current?.focus();
  };

  return (
    <div ref={top} tabIndex={-1} className="max-w-2xl outline-none">
      <div className="mb-8">
        <div className="bds-steps">
          <p>{done ? <b>Your results</b> : <>Question {step + 1} of {questions.length}</>}</p>
          <div className="bds-steps-bar" aria-hidden="true" style={{ "--steps": questions.length } as React.CSSProperties}>
            {questions.map((x, i) => <i key={x.id} className={done || i < step ? "done" : i === step ? "now" : undefined} />)}
          </div>
        </div>
      </div>

      {done ? (
        <>
          <Results results={evaluate(answers, rules, schemes)} />
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => go(questions.length - 1)} className="bds-btn bds-btn-secondary">
              Change my answers
            </button>
            <button
              type="button"
              onClick={() => { setAnswers({}); go(0); }}
              className="bds-btn bds-btn-link"
            >
              Start over
            </button>
          </div>
        </>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); go(step + 1); }}>
          <Question key={q.id} q={q} value={answers[q.id]} onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))} />
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => go(step - 1)}
              className="bds-btn bds-btn-secondary disabled:hidden"
            >
              Back
            </button>
            <button type="submit" className="bds-btn">
              {step === questions.length - 1 ? "See results" : answers[q.id] === undefined ? "Skip this question" : "Continue"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
