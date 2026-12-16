import { DIPLOMACY } from "../../../shared/diplomacy";
import { LangText } from "./LangText";
import { officeContact } from "./officeContact";

const HERO_BTN =
  "btn-p inline-flex items-center gap-2 border-none bg-bg px-7 py-3.5 text-[13px] font-semibold tracking-wide text-dark no-underline transition-[background-color,color] duration-250 hover:bg-accent hover:text-bg max-sm:px-5 max-sm:py-3 max-sm:text-xs";

function TitleLines({ text }) {
  const lines = text.split("\n");
  return lines.map((line, index) => (
    <span key={line}>
      {index > 0 ? (
        <>
          <br />{" "}
        </>
      ) : null}
      {line}
    </span>
  ));
}

function HeroTitle() {
  return (
    <>
      <span className="cs">
        <TitleLines text={DIPLOMACY.hero.title.cs} />
      </span>
      <span className="en">
        <TitleLines text={DIPLOMACY.hero.title.en} />
      </span>
    </>
  );
}

function HeroCopy({ person }) {
  return (
    <div className="flex w-full flex-col gap-8 max-[640px]:gap-7">
      <p className="max-w-[640px] text-balance text-[clamp(20px,2.2vw,28px)] leading-[1.35] font-light tracking-[-0.4px] text-bg max-sm:text-[17px]">
        <LangText cs={DIPLOMACY.hero.subtitle.cs} en={DIPLOMACY.hero.subtitle.en} />
      </p>
      <div className="flex flex-wrap items-end justify-between gap-10 max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-8">
        <p className="max-w-[540px] text-pretty text-lg leading-[1.65] font-light text-[rgba(245,245,243,0.72)] max-sm:text-[15px]">
          <LangText cs={DIPLOMACY.hero.body.cs} en={DIPLOMACY.hero.body.en} />
        </p>
        {person ? (
          <a href={`mailto:${person.email}`} className={`${HERO_BTN} shrink-0`}>
            <LangText cs={DIPLOMACY.hero.cta.cs} en={DIPLOMACY.hero.cta.en} />
          </a>
        ) : null}
      </div>
    </div>
  );
}

export function DiplomacyHero() {
  const person = officeContact();

  return (
    <section
      className="hero-full relative flex min-h-screen flex-col justify-end overflow-hidden bg-dark pt-24 max-sm:min-h-0 max-sm:justify-start"
      id="hero"
    >
      <div className="hero-mobile-head relative hidden w-full shrink-0 bg-dark max-sm:block">
        <div className="z-[3] px-5">
          <h1 className="text-balance text-[clamp(36px,10vw,52px)] leading-[0.95] font-extrabold tracking-[-1.5px] text-bg">
            <HeroTitle />
          </h1>
        </div>
      </div>

      <div className="hero-mobile-body relative z-[3] max-w-[1100px] max-sm:max-w-full max-sm:px-5">
        <h1
          className="mb-8 max-w-[10em] translate-y-6 text-balance text-[clamp(52px,6.2vw,104px)] leading-[0.92] font-extrabold tracking-[-2.5px] text-bg opacity-0 max-lg:tracking-[-2px] max-sm:hidden"
          id="heroTitle"
        >
          <HeroTitle />
        </h1>

        <div
          className="translate-y-4 opacity-0 max-[480px]:gap-5"
          id="heroBottom"
        >
          <HeroCopy person={person} />
        </div>
      </div>
    </section>
  );
}
