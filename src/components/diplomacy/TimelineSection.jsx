import { DIPLOMACY } from "../../../shared/diplomacy";
import { LangText } from "./LangText";
import { SectionHead } from "./SectionHead";

export function TimelineSection() {
  const { timeline } = DIPLOMACY;

  return (
    <section className="sec bg-bg" id="kde-jsme-byli">
      <div className="inner">
        <SectionHead
          label={timeline.label}
          title={timeline.title}
          titleEm={timeline.titleEm}
        />
        <ol className="relative m-0 max-w-[720px] list-none border-l border-separator p-0">
          {timeline.items.map((item, index) => (
            <li
              key={item.title.cs}
              className={`rev d${index + 1} relative pb-12 pl-8 last:pb-0`}
            >
              <span
                className="absolute top-[7px] -left-[5px] h-2.5 w-2.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              {item.meta ? (
                <div className="font-mono text-[12px] tracking-[0.3px] text-accent">
                  <LangText cs={item.meta.cs} en={item.meta.en} />
                </div>
              ) : null}
              <h3
                className={`text-balance text-[22px] leading-[1.25] font-semibold tracking-[-0.4px] text-dark max-sm:text-xl ${item.meta ? "mt-2" : ""}`}
              >
                <LangText cs={item.title.cs} en={item.title.en} />
              </h3>
            </li>
          ))}
        </ol>
        <p className="rev d4 mt-12 max-w-[640px] text-pretty text-[14px] leading-[1.7] font-light text-mid">
          <LangText cs={timeline.note.cs} en={timeline.note.en} />
        </p>
      </div>
    </section>
  );
}
