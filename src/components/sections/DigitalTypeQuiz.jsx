import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../../context/LangContext";
import {
  CHOICE_QUESTIONS,
  HOURS_QUESTION,
  TOTAL_QUESTIONS,
  daysPerYear,
  resultFor,
  scoreHours,
  shuffle,
} from "../../data/digitalTypeQuiz";
import { prefersReducedMotion } from "../../utils/motion";
import { PhoneFrame } from "../ui/PhoneFrame";
import { QuizIcon } from "../ui/QuizIcon";
import { QuizScreenTime } from "./QuizScreenTime";

const ADVANCE_DELAY = 320;

function makeRun() {
  return CHOICE_QUESTIONS.map((q) => shuffle(q.answers));
}

function StatusBar() {
  const now = new Date();
  const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  return (
    <div className="fake-news-phone__status max-lg:!hidden" aria-hidden="true">
      <span>{time}</span>
      <span className="flex items-center gap-[4px]" aria-hidden="true">
        <svg width="13" height="9" viewBox="0 0 15 10" fill="none">
          <rect x="0" y="6" width="2.5" height="4" rx="0.4" fill="currentColor" />
          <rect x="4" y="4" width="2.5" height="6" rx="0.4" fill="currentColor" />
          <rect x="8" y="2" width="2.5" height="8" rx="0.4" fill="currentColor" />
          <rect x="12" y="0" width="2.5" height="10" rx="0.4" fill="currentColor" opacity="0.35" />
        </svg>
        <svg width="19" height="10" viewBox="0 0 22 11" fill="none">
          <rect x="0.6" y="0.6" width="18" height="9.8" rx="2.2" stroke="currentColor" strokeWidth="1.2" />
          <rect x="2.2" y="2.2" width="13.4" height="6.6" rx="1" fill="currentColor" />
        </svg>
      </span>
    </div>
  );
}

function HomeBar() {
  return (
    <div className="fake-news-phone__home flex justify-center py-2.5" aria-hidden="true">
      <div className="h-[4px] w-[108px] rounded-full bg-dark/18" />
    </div>
  );
}

function QuizOrbits({ step }) {
  const angle = (step / TOTAL_QUESTIONS) * 360;
  return (
    <div className="pointer-events-none absolute top-1/2 left-1/2 -z-10 aspect-square w-[108%] -translate-1/2 max-lg:hidden" aria-hidden="true">
      <div className="absolute inset-0 rounded-full border border-accent/30 motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out-expo" style={{ rotate: `${angle + 62}deg` }}>
        <span className="absolute top-0 left-1/2 size-2.5 -translate-1/2 rounded-full bg-accent shadow-[0_0_18px_4px_#4a7bff80]" />
      </div>
      <div className="absolute -inset-[19%] rounded-full border border-accent/15 motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out-expo" style={{ rotate: `${-angle - 105}deg` }}>
        <span className="absolute top-0 left-1/2 size-2 -translate-1/2 rounded-full bg-[#83a6ff]" />
      </div>
    </div>
  );
}

export function DigitalTypeQuiz() {
  const { isEn } = useLang();
  const t = (cs, en) => (isEn ? en : cs);
  const [run, setRun] = useState(makeRun);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [hours, setHours] = useState(3);
  const timer = useRef(null);
  const heading = useRef(null);
  const thread = useRef(null);
  const dock = useRef(null);
  const previousStep = useRef(0);
  const finished = step === TOTAL_QUESTIONS;
  const isHoursStep = step === CHOICE_QUESTIONS.length;
  const question = CHOICE_QUESTIONS[step] ?? HOURS_QUESTION;
  const result = finished
    ? resultFor(answers.reduce((sum, answer) => sum + answer.points, scoreHours(hours)))
    : null;

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useLayoutEffect(() => {
    if (previousStep.current === step) return;
    previousStep.current = step;
    thread.current.scrollTop = 0;
    heading.current.focus({ preventScroll: true });
    const { top } = thread.current.getBoundingClientRect();
    const clippedBelow = dock.current.getBoundingClientRect().bottom > window.innerHeight;
    if (top < 68 || (clippedBelow && top > 110)) {
      thread.current.scrollIntoView({
        block: "start",
        behavior: prefersReducedMotion() ? "instant" : "smooth",
      });
    }
  }, [step]);

  const handlePick = (answer) => {
    if (timer.current !== null) return;
    // Replace the answer at this step, never add points twice after going back.
    setAnswers((prev) => [...prev.slice(0, step), answer, ...prev.slice(step + 1)]);
    const advance = () => {
      timer.current = null;
      setStep(step + 1);
    };
    if (prefersReducedMotion()) advance();
    else timer.current = window.setTimeout(advance, ADVANCE_DELAY);
  };

  const handleBack = () => {
    window.clearTimeout(timer.current);
    timer.current = null;
    setStep(step - 1);
  };

  const handleReset = () => {
    setRun(makeRun());
    setAnswers([]);
    setHours(3);
    setStep(0);
  };

  const handleKey = (event) => {
    if (!run[step] || event.altKey || event.metaKey || event.ctrlKey || event.repeat) return;
    const index = ["a", "b", "c", "d"].indexOf(event.key.toLowerCase());
    if (index !== -1) handlePick(run[step][index]);
  };

  return (
    <>
      <QuizOrbits step={step} />
      <PhoneFrame className="dtq-phone">
        <StatusBar />
        <div ref={thread} className="fake-news-phone__thread scroll-mt-24" onKeyDown={handleKey} data-lenis-prevent>
          <div className="flex min-h-11 shrink-0 items-center justify-between">
            <span className="font-mono text-xs font-medium tracking-wide text-accent2">
              {finished ? t("Tvůj digitální typ", "Your digital type") : `${t("Otázka", "Question")} ${step + 1} / ${TOTAL_QUESTIONS}`}
            </span>
            {step > 0 && (
              <button type="button" className="min-h-11 cursor-pointer rounded-lg px-2 text-sm font-medium text-dark/75 hover:text-accent2 focus-visible:outline-accent2" onClick={handleBack}>
                <span aria-hidden="true">← </span>{t("Zpět", "Back")}
              </button>
            )}
          </div>
          <div className="flex shrink-0 gap-1" role="progressbar" aria-label={t("Postup kvízem", "Quiz progress")} aria-valuemin={0} aria-valuemax={TOTAL_QUESTIONS} aria-valuenow={Math.min(step + 1, TOTAL_QUESTIONS)}>
            {Array.from({ length: TOTAL_QUESTIONS }, (_, i) => (
              <span key={i} className={`h-1 flex-1 rounded-full motion-safe:transition-colors ${i <= step ? "bg-accent2" : "bg-dark/10"}`} />
            ))}
          </div>
          <div key={step} className="dtq-step mt-5">
            <QuizIcon name={result?.id ?? question.id ?? "hours"} />
            <h3 id="dtq-question" ref={heading} tabIndex={-1} className={`mt-3 mb-5 font-bold leading-[1.27] tracking-tight text-dark outline-none ${finished ? "text-2xl" : "text-[19px]"}`}>
              {finished ? t(result.titleCs, result.titleEn) : t(question.cs, question.en)}
            </h3>
            {finished ? (
              <>
                <p className="text-sm leading-relaxed text-dark/80">{t(result.textCs, result.textEn)}</p>
                {result.helpCs && (
                  <p className="mt-3 border-l-2 border-accent pl-3 text-[13px] leading-relaxed text-dark">
                    {t(result.helpCs, result.helpEn)}
                  </p>
                )}
                <p className="mt-4 font-mono text-xs text-accent2">
                  {hours} {t("h denně", "h a day")} ≈ {daysPerYear(hours)} {t("dní za rok", "days a year")}
                </p>
              </>
            ) : isHoursStep ? (
              <QuizScreenTime hours={hours} onChange={setHours} />
            ) : (
              <div className="flex flex-col gap-2.5" role="group" aria-labelledby="dtq-question">
                {run[step].map((answer, i) => (
                  <button
                    key={answer.cs}
                    type="button"
                    onClick={() => handlePick(answer)}
                    className="dtq-card"
                    style={{ animationDelay: `${i * 40}ms` }}
                    aria-pressed={answers[step] === answer}
                    aria-keyshortcuts={"ABCD"[i]}
                  >
                    <span aria-hidden="true">{answers[step] === answer ? "✓" : "ABCD"[i]}</span>
                    {t(answer.cs, answer.en)}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div ref={dock} className="shrink-0 px-5 pt-3 pb-4 lg:pb-1">
          {finished || isHoursStep ? (
            <button type="button" onClick={finished ? handleReset : () => setStep(TOTAL_QUESTIONS)} className="min-h-12 w-full cursor-pointer rounded-xl bg-dark px-3 py-3 text-sm font-semibold text-white hover:bg-accent2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent2 motion-safe:transition-colors">
              {finished ? t("Zkusit znovu", "Try again") : t("Zobrazit výsledek", "Show my result")}
              <span aria-hidden="true">{finished ? " ↻" : " →"}</span>
            </button>
          ) : (
            <p className="flex items-center justify-center gap-2 text-xs text-dark/70">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3" />
              </svg>
              {t("Nic se neukládá ani neodesílá", "Nothing is saved or sent")}
            </p>
          )}
          {finished && (
            <Link to="/workshops#poptavka" className="mt-3 block text-center text-[13px] text-accent2 underline underline-offset-4">
              {t("Chci workshop na škole", "Request a school workshop")}
            </Link>
          )}
          <HomeBar />
        </div>
      </PhoneFrame>
    </>
  );
}
