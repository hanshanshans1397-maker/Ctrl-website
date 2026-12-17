import { useEffect, useRef, useState } from "react";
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

const ADVANCE_DELAY = 320;

function makeRun() {
  return CHOICE_QUESTIONS.map((q) => shuffle(q.answers));
}

function StatusBar() {
  const now = new Date();
  const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  return (
    <div className="fake-news-phone__status">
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

export function DigitalTypeQuiz() {
  const { isEn } = useLang();
  const t = (cs, en) => (isEn ? en : cs);

  const [run, setRun] = useState(makeRun);
  const [step, setStep] = useState(0);
  const [points, setPoints] = useState([]);
  const [picked, setPicked] = useState(null);
  const [hours, setHours] = useState(3);
  const [hoursSent, setHoursSent] = useState(false);
  const [finished, setFinished] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const isHoursStep = step === CHOICE_QUESTIONS.length;
  const question = CHOICE_QUESTIONS[step];
  const total = points.reduce((a, b) => a + b, 0) + (finished ? scoreHours(hours) : 0);
  const result = finished ? resultFor(total) : null;

  const handlePick = (index, answer) => {
    if (picked !== null) return;
    setPicked(index);
    const advance = () => {
      setPoints((p) => [...p, answer.points]);
      setStep((s) => s + 1);
      setPicked(null);
    };
    if (prefersReducedMotion()) advance();
    else timer.current = window.setTimeout(advance, ADVANCE_DELAY);
  };

  const handleReset = () => {
    window.clearTimeout(timer.current);
    setRun(makeRun());
    setStep(0);
    setPoints([]);
    setPicked(null);
    setHours(3);
    setHoursSent(false);
    setFinished(false);
  };

  const progress = finished ? 100 : (step / TOTAL_QUESTIONS) * 100;

  let body;
  let dock = null;

  if (finished) {
    body = (
      <div key="result" className="dtq-step flex flex-col">
        <div className="mb-3 text-[44px] leading-none" aria-hidden="true">
          {result.emoji}
        </div>
        <p className="mb-1 font-mono text-[9px] uppercase tracking-[1.6px] text-accent">
          {t("Tvůj digitální typ", "Your digital type")}
        </p>
        <h3 className="mb-3 text-[24px] leading-[1.1] font-extrabold tracking-[-0.8px] text-dark">
          {t(result.titleCs, result.titleEn)}
        </h3>
        <p className="text-[13.5px] leading-[1.6] text-mid">{t(result.textCs, result.textEn)}</p>
        {result.helpCs && (
          <p className="mt-3 border-l-2 border-accent pl-3 text-[13px] leading-[1.55] text-dark">
            {t(result.helpCs, result.helpEn)}
          </p>
        )}
      </div>
    );
    dock = (
      <>
        <button
          type="button"
          onClick={handleReset}
          className="fake-news-action fake-news-action--next"
        >
          {t("Zkusit znovu", "Try again")}
        </button>
        <Link
          to="/workshops#poptavka"
          className="mt-2.5 block text-center text-[12px] leading-snug text-accent underline underline-offset-4"
        >
          {t("Chceš workshop CTRL Europe na vaší škole?", "Want a CTRL Europe workshop at your school?")}
        </Link>
      </>
    );
  } else if (isHoursStep && hoursSent) {
    body = (
      <div key="reveal" className="dtq-step flex flex-col">
        <p className="mb-2 font-mono text-[9px] uppercase tracking-[1.6px] text-mid">
          {t("Tvůj tip", "Your guess")} · {hours} h
        </p>
        <p className="text-[22px] leading-[1.2] font-extrabold tracking-[-0.6px] text-dark">
          {t(
            `To je ${daysPerYear(hours)} dní ročně.`,
            `That is ${daysPerYear(hours)} days a year.`,
          )}
        </p>
        <p className="mt-3 text-[13.5px] leading-[1.6] text-mid">
          {t(
            "Chceš znát přesné číslo? Nastavení → Čas u obrazovky / Digitální rovnováha.",
            "Want the exact number? Settings → Screen Time / Digital Wellbeing.",
          )}
        </p>
      </div>
    );
    dock = (
      <button
        type="button"
        onClick={() => setFinished(true)}
        className="fake-news-action fake-news-action--next"
      >
        {t("Zobrazit výsledek", "Show my result")}
        <span aria-hidden="true">&rarr;</span>
      </button>
    );
  } else if (isHoursStep) {
    body = (
      <div key="hours" className="dtq-step flex flex-col">
        <h3 className="mb-6 text-[17px] leading-[1.3] font-bold tracking-[-0.3px] text-dark">
          {t(HOURS_QUESTION.cs, HOURS_QUESTION.en)}
        </h3>
        <p className="mb-4 text-center text-[44px] leading-none font-extrabold tracking-[-2px] text-dark tabular-nums">
          {hours}
          <span className="ml-1 text-[18px] font-semibold tracking-normal text-mid">h</span>
        </p>
        <input
          type="range"
          min={HOURS_QUESTION.min}
          max={HOURS_QUESTION.max}
          step={1}
          value={hours}
          onChange={(e) => setHours(Number(e.target.value))}
          aria-label={t(HOURS_QUESTION.cs, HOURS_QUESTION.en)}
          className="dtq-range w-full"
        />
        <div className="mt-1.5 flex justify-between font-mono text-[10px] text-mid tabular-nums">
          <span>0 h</span>
          <span>10 h</span>
        </div>
      </div>
    );
    dock = (
      <button
        type="button"
        onClick={() => setHoursSent(true)}
        className="fake-news-action fake-news-action--next"
      >
        {t("Odeslat", "Submit")}
        <span aria-hidden="true">&rarr;</span>
      </button>
    );
  } else {
    body = (
      <div key={question.id} className="dtq-step flex flex-col">
        <h3 className="mb-4 text-[17px] leading-[1.3] font-bold tracking-[-0.3px] text-dark">
          {t(question.cs, question.en)}
        </h3>
        <div className="flex flex-col gap-2" role="group" aria-label={t(question.cs, question.en)}>
          {run[step].map((answer, i) => (
            <button
              key={answer.cs}
              type="button"
              onClick={() => handlePick(i, answer)}
              className={`dtq-card${picked === i ? " is-picked" : ""}`}
              style={{ animationDelay: `${i * 55}ms` }}
              aria-pressed={picked === i}
            >
              {t(answer.cs, answer.en)}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <PhoneFrame>
      <StatusBar />
      <div
        className="mx-4 mt-1 h-[3px] shrink-0 overflow-hidden rounded-full bg-[rgba(11,16,32,0.08)]"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={TOTAL_QUESTIONS}
        aria-valuenow={finished ? TOTAL_QUESTIONS : step}
      >
        <div className="dtq-progress h-full bg-accent" style={{ width: `${progress}%` }} />
      </div>
      <div className="fake-news-phone__thread" aria-live="polite">
        {!finished && (
          <p className="mb-3 font-mono text-[9px] uppercase tracking-[1.6px] text-mid">
            {Math.min(step + 1, TOTAL_QUESTIONS)} / {TOTAL_QUESTIONS}
          </p>
        )}
        {body}
      </div>
      <div className="fake-news-phone__dock">
        {dock}
        <HomeBar />
      </div>
    </PhoneFrame>
  );
}
