import { DIPLOMACY } from "../../../shared/diplomacy";
import { LangText } from "./LangText";

export function ImpartialitySection() {
  const { impartiality } = DIPLOMACY;

  return (
    <section className="sec bg-dark" id="nestrannost">
      <div className="inner">
        <div className="section-head rev !mb-8">
          <span className="section-label cs">{impartiality.label.cs}</span>
          <h2 className="m-0 max-w-[12em] text-balance text-[clamp(36px,5vw,68px)] leading-[1.05] font-semibold tracking-[-2px] text-bg max-sm:tracking-[-1px]">
            <LangText cs={impartiality.lead.cs} en={impartiality.lead.en} />
          </h2>
        </div>
        <p className="rev d2 max-w-[640px] text-pretty text-lg leading-[1.7] font-light text-[rgba(245,245,243,0.72)] max-sm:text-[15px]">
          <LangText cs={impartiality.body.cs} en={impartiality.body.en} />
        </p>
      </div>
    </section>
  );
}
