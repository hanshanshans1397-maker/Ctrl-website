import { DIPLOMACY } from "../../../shared/diplomacy";
import { LangText } from "./LangText";

export function ClosingQuote() {
  return (
    <section className="sec bg-dark" id="citace">
      <div className="inner">
        <blockquote className="rev m-0">
          <p className="max-w-[18ch] text-balance text-[clamp(32px,4.6vw,64px)] leading-[1.12] font-light tracking-[-1.6px] text-bg max-sm:tracking-[-1px]">
            <LangText cs={DIPLOMACY.quote.cs} en={DIPLOMACY.quote.en} />
          </p>
        </blockquote>
      </div>
    </section>
  );
}
