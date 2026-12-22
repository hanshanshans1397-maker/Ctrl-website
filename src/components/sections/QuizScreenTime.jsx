import { useLang } from "../../context/LangContext";
import { HOURS_QUESTION, daysPerYear } from "../../data/digitalTypeQuiz";

export function QuizScreenTime({ hours, onChange }) {
  const { isEn } = useLang();
  const days = daysPerYear(hours);
  const { min, max } = HOURS_QUESTION;

  return (
    <div>
      <div className="flex items-baseline justify-center gap-1.5 text-dark">
        <span className="text-[40px] font-bold leading-none tracking-tight tabular-nums">{hours}</span>
        <span className="text-sm font-medium">{isEn ? "h / day" : "h / den"}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={1}
        value={hours}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-labelledby="dtq-question"
        aria-valuetext={isEn ? `${hours} h per day, about ${days} days a year` : `${hours} h denně, přibližně ${days} dní za rok`}
        className="h-11 w-full cursor-pointer rounded-lg accent-accent2 focus-visible:outline-2 focus-visible:outline-accent2"
      />
      <div aria-hidden="true" className="-mt-2 flex justify-between font-mono text-xs text-dark/70">
        <span>{min} h</span>
        <span>{max} h</span>
      </div>
      <div className="my-4 rounded-2xl bg-dark p-4 text-white">
        <p className="mb-3 text-sm font-medium">
          <strong className="text-xl tabular-nums text-[#90afff]">≈ {days}</strong>{" "}
          {isEn ? "days a year" : "dní za rok"}
        </p>
        <div aria-hidden="true" className="grid grid-cols-[repeat(37,1fr)] gap-[3px]">
          {Array.from({ length: 365 }, (_, day) => (
            <span
              key={day}
              className={`aspect-square rounded-[1px] motion-safe:transition-colors ${day < days ? "bg-[#83a6ff]" : "bg-white/20"}`}
            />
          ))}
        </div>
      </div>
      <p className="text-[13px] leading-relaxed text-dark/70">
        {isEn
          ? "Check your daily average in Settings → Screen Time or Digital Wellbeing."
          : "Denní průměr najdeš v Nastavení → Čas u obrazovky nebo Digitální rovnováha."}
      </p>
    </div>
  );
}
