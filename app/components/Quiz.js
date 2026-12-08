"use client";
import { useState } from "react";
import { quiz, quizResults } from "../data";

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const done = step >= quiz.length;
  const score = answers.reduce((s, a) => s + a.score, 0);
  const max = quiz.length * 3;
  const result = quizResults.find((r) => score >= r.min);
  const pct = Math.round((score / max) * 100);

  const pick = (opt) => {
    setAnswers([...answers.slice(0, step), opt]);
    setTimeout(() => setStep(step + 1), 380);
  };
  const reset = () => { setAnswers([]); setStep(0); };

  return (
    <div className="quiz">
      <div className="quiz-progress">
        {quiz.map((_, i) => <span key={i} className={i < step ? "is-done" : i === step ? "is-now" : ""} />)}
      </div>

      {!done ? (
        <div className="quiz-step" key={step}>
          <span className="mono-label">Question {step + 1} of {quiz.length}</span>
          <h3>{quiz[step].q}</h3>
          <div className="quiz-options">
            {quiz[step].options.map((o) => (
              <button key={o.label} className={answers[step] === o ? "is-picked" : ""} onClick={() => pick(o)}>
                {o.label}
              </button>
            ))}
          </div>
          {step > 0 && <button className="quiz-back" onClick={() => setStep(step - 1)}>← Back</button>}
        </div>
      ) : (
        <div className="quiz-result" key="result">
          <div className="score-ring" style={{ "--p": pct }}>
            <span>{pct}<small>%</small></span>
          </div>
          <div>
            <span className="mono-label">Your harmony score</span>
            <h3>{result.title}</h3>
            <p>{result.text}</p>
            <ul className="quiz-notes">
              {answers.map((a, i) => <li key={i}><strong>{a.label}:</strong> {a.note}</li>)}
            </ul>
            <div className="quiz-actions">
              <a href="#contact" className="btn btn-primary">Get the full audit</a>
              <button className="btn btn-ghost-light" onClick={reset}>Retake</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
