import { DIPLOMACY } from "../../../shared/diplomacy";
import { LangText } from "./LangText";
import { SectionHead } from "./SectionHead";

const DELAY = ["d1", "d2", "d3"];

export function PillarsSection() {
  const { pillars } = DIPLOMACY;

  return (
    <section className="sec bg-bg" id="smeri">
      <div className="inner">
        <SectionHead
          label={pillars.label}
          title={pillars.title}
          titleEm={pillars.titleEm}
        />
        <div>
          {pillars.items.map((item, index) => (
            <article
              key={item.n}
              className={`rev ${DELAY[index] ?? "d3"} group grid grid-cols-1 gap-5 border-t border-separator py-12 transition-colors duration-300 hover:bg-[rgba(74,123,255,0.045)] lg:grid-cols-[4.5rem_minmax(0,0.9fr)_minmax(0,1.15fr)] lg:items-start lg:gap-10 lg:px-6 lg:py-16 last:border-b`}
            >
              <div className="font-mono text-[13px] font-medium tracking-[2px] text-accent lg:pt-2">
                {item.n}
              </div>
              <h3 className="text-balance text-[clamp(26px,2.6vw,34px)] leading-[1.15] font-semibold tracking-[-0.7px] text-dark">
                <LangText cs={item.title.cs} en={item.title.en} />
              </h3>
              <p className="text-pretty text-[15px] leading-[1.8] font-light text-mid lg:pt-1.5 max-lg:text-base max-lg:leading-[1.7]">
                <LangText cs={item.body.cs} en={item.body.en} />
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
