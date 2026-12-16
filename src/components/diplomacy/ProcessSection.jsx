import { DIPLOMACY } from "../../../shared/diplomacy";
import { LangText } from "./LangText";
import { SectionHead } from "./SectionHead";

export function ProcessSection() {
  const { process } = DIPLOMACY;

  return (
    <section className="sec bg-bg2" id="jak-to-funguje">
      <div className="inner">
        <SectionHead
          label={process.label}
          title={process.title}
          titleEm={process.titleEm}
        />
        <ol className="grid grid-cols-1 gap-px bg-separator sm:grid-cols-2 xl:grid-cols-4">
          {process.steps.map((step, index) => (
            <li
              key={step.n}
              className={`rev ${index < 3 ? `d${index + 1}` : "d4"} flex h-full flex-col bg-card px-6 py-8 max-sm:px-5 max-sm:py-7`}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-[13px] font-medium tracking-[1px] text-accent">
                  {step.n}
                </span>
                <span className="h-px flex-1 bg-separator" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-balance text-[18px] leading-[1.35] font-semibold tracking-[-0.3px] text-dark">
                <LangText cs={step.title.cs} en={step.title.en} />
              </h3>
              {step.detail ? (
                <p className="mt-3 text-pretty text-[14px] leading-[1.6] font-light text-mid">
                  <LangText cs={step.detail.cs} en={step.detail.en} />
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
