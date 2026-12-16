import { Link } from "react-router-dom";
import { DIPLOMACY } from "../../../shared/diplomacy";
import { LangText } from "./LangText";
import { officeContact } from "./officeContact";
import { SectionHead } from "./SectionHead";

function IconMail() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 h-3.5 w-3.5 shrink-0"
      aria-hidden="true"
    >
      <rect x="1.5" y="3.5" width="13" height="9" rx="1.2" />
      <path d="M2 4.5 8 9l6-4.5" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 h-3.5 w-3.5 shrink-0"
      aria-hidden="true"
    >
      <path d="M3.2 2.8h2.1l1.1 2.6-1.3 1.1a8.2 8.2 0 0 0 4.4 4.4l1.1-1.3 2.6 1.1v2.1c0 .5-.4 1-1 1A11.2 11.2 0 0 1 2.2 3.8c0-.6.5-1 1-1Z" />
    </svg>
  );
}

const CONTACT_LINK =
  "inline-flex items-start gap-2.5 rounded-sm text-[14px] leading-snug font-medium tracking-[-0.2px] text-dark no-underline transition-colors duration-200 hover:text-accent focus-visible:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

const EVENT_LINK =
  "font-medium text-dark no-underline decoration-accent decoration-1 underline-offset-[5px] transition-colors duration-200 hover:text-accent focus-visible:text-accent focus-visible:underline focus-visible:outline-none";

export function InstitutionsSection() {
  const { institutions, hero } = DIPLOMACY;
  const person = officeContact();

  return (
    <section className="sec scroll-mt-24 bg-bg" id="kontakt">
      <div className="inner">
        <SectionHead label={institutions.label} title={institutions.title} />
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.75fr)] lg:gap-20">
          <p className="rev d1 max-w-[540px] text-pretty text-lg leading-[1.7] font-light text-mid max-sm:text-[15px]">
            <LangText cs={institutions.inviteLead.cs} en={institutions.inviteLead.en} />{" "}
            <Link to="/news/ctrl-day" className={EVENT_LINK}>
              CTRL Day
            </Link>{" "}
            <LangText cs={institutions.inviteAnd.cs} en={institutions.inviteAnd.en} />{" "}
            <Link to="/summit" className={EVENT_LINK}>
              CTRL Summit
            </Link>.
          </p>

          {person ? (
            <article className="rev d2 border border-[rgba(11,16,32,0.08)] bg-card px-6 py-7 sm:px-7 sm:py-8">
              <div className="mb-5 flex items-center gap-3">
                {person.photo ? (
                  <img
                    src={person.photo}
                    alt=""
                    className="h-11 w-11 shrink-0 rounded-full object-cover object-[center_18%] outline outline-1 outline-[oklch(0_0_0/0.1)]"
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
                <div className="min-w-0 font-mono text-[10px] leading-[1.45] tracking-[1.6px] text-accent uppercase">
                  <LangText cs={person.roleCs} en={person.roleEn} />
                </div>
              </div>
              <h3 className="text-balance text-[22px] leading-[1.15] font-semibold tracking-[-0.4px] text-dark">
                {person.name}
              </h3>
              <p className="mt-3 text-pretty text-[14px] leading-[1.7] font-light text-mid">
                <LangText cs={person.scopeCs} en={person.scopeEn} />
              </p>
              <div className="mt-6 flex flex-col gap-2.5 border-t border-separator pt-5">
                <a href={`mailto:${person.email}`} className={CONTACT_LINK}>
                  <IconMail />
                  <span className="min-w-0 break-all">{person.email}</span>
                </a>
                <a href={`tel:${person.phone.replaceAll(" ", "")}`} className={CONTACT_LINK}>
                  <IconPhone />
                  <span className="tracking-[0.2px] tabular-nums">{person.phone}</span>
                </a>
              </div>
              <a href={`mailto:${person.email}`} className="btn-p mt-6">
                <LangText cs={hero.cta.cs} en={hero.cta.en} />
              </a>
            </article>
          ) : null}
        </div>
      </div>
    </section>
  );
}
