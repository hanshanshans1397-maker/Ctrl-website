import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../context/LangContext";
import { getInstagramUrl, CONTACT_EMAIL, TIKTOK_URL } from "../utils/socialLinks";
import { ORGANIZATION } from "../utils/organizationInfo";

function IconInstagram() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-[14px] h-[14px] shrink-0"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-[14px] h-[14px] shrink-0"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function IconTikTok() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-[14px] h-[14px] shrink-0"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.16 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.18 8.18 0 0 0 4.76 1.52V6.84a4.85 4.85 0 0 1-1.01-.15z" />
    </svg>
  );
}

export function Footer() {
  const { isEn } = useLang();
  const instagramUrl = getInstagramUrl(isEn);
  const accRef = useRef(null);

  // Desktop: all columns always open. Mobile (<=480px): collapsed accordions.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 480px)");
    const sync = () => {
      const items = accRef.current?.querySelectorAll("details.footer-acc") || [];
      items.forEach((d) => {
        if (mq.matches) d.removeAttribute("open");
        else d.setAttribute("open", "");
      });
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <footer className="overflow-hidden border-t border-[rgba(245,245,243,0.06)] bg-dark px-[52px] pt-10 pb-7 max-lg:px-6 max-lg:pt-9 max-lg:pb-6 max-[480px]:px-5 max-[480px]:pt-7 max-[480px]:pb-5">
      <style>{`
        .footer-acc summary { list-style: none; }
        .footer-acc summary::-webkit-details-marker { display: none; }
        .footer-acc__chevron { display: none; width: 14px; height: 14px; color: rgba(245,245,243,0.5); transition: transform 0.2s ease; flex-shrink: 0; }
        @media (min-width: 481px) {
          .footer-acc summary { pointer-events: none; }
        }
        @media (max-width: 480px) {
          .footer-accs { gap: 0 !important; width: 100%; }
          .footer-acc { width: 100%; border-bottom: 1px solid rgba(245,245,243,0.06); }
          .footer-acc:first-child { border-top: 1px solid rgba(245,245,243,0.06); }
          .footer-acc summary { display: flex; justify-content: space-between; align-items: center; cursor: pointer; padding: 14px 0; -webkit-tap-highlight-color: transparent; }
          .footer-acc summary h4 { margin-bottom: 0 !important; }
          .footer-acc__chevron { display: block; }
          .footer-acc[open] .footer-acc__chevron { transform: rotate(180deg); }
          .footer-acc__body { padding-bottom: 10px; }
        }
      `}</style>
      <div className="mx-auto max-w-[1300px]" data-footer-inner="">
        <div className="mb-8 flex items-start justify-between border-b border-[rgba(245,245,243,0.06)] pb-8 max-lg:mb-6 max-lg:flex-col max-lg:gap-7 max-lg:pb-6 max-[480px]:mb-5 max-[480px]:gap-5 max-[480px]:pb-5">
          <div>
            <Link
              to="/"
              className="flex items-baseline gap-[0.1em] no-underline text-[clamp(22px,2.5vw,30px)] font-extrabold leading-[0.95] tracking-[-1px] text-bg"
            >
              <img
                src="/ctrl_logo_cropped.png"
                alt="CTRL"
                className="h-[1cap] w-auto"
              />
              <span>Europe</span>
            </Link>
            <div className="mt-3 font-mono text-[11px] text-[rgba(245,245,243,0.5)] italic">
              "Take control before someone else does."
            </div>
          </div>
          <div ref={accRef} className="footer-accs flex gap-14 max-lg:flex-wrap max-lg:gap-8 max-[480px]:flex-col max-[480px]:gap-5">
            <details className="footer-acc" open>
              <summary>
                <h4 className="cs mb-3.5 font-mono text-[10px] font-bold tracking-[2px] text-[rgba(245,245,243,0.88)] uppercase">
                Projekt
              </h4>
              <h4 className="en mb-3.5 font-mono text-[10px] font-bold tracking-[2px] text-[rgba(245,245,243,0.88)] uppercase">
                Project
              </h4>
                <svg className="footer-acc__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>
              </summary>
              <div className="footer-acc__body">
              <Link
                to="/"
                className="mb-2 block text-[13px] font-light text-[rgba(245,245,243,0.4)] no-underline transition-colors duration-200 hover:text-bg"
              >
                <span className="cs">Domů</span>
                <span className="en">Home</span>
              </Link>
              <Link
                to="/about"
                className="mb-2 block text-[13px] font-light text-[rgba(245,245,243,0.4)] no-underline transition-colors duration-200 hover:text-bg"
              >
                <span className="cs">O nás</span>
                <span className="en">About</span>
              </Link>
              <Link
                to="/diplomacie"
                className="mb-2 block text-[13px] font-light text-[rgba(245,245,243,0.4)] no-underline transition-colors duration-200 hover:text-bg"
              >
                <span className="cs">Diplomacie</span>
                <span className="en">Diplomacy</span>
              </Link>
              <Link
                to="/news"
                className="mb-2 block text-[13px] font-light text-[rgba(245,245,243,0.4)] no-underline transition-colors duration-200 hover:text-bg"
              >
                <span className="cs">Aktuality</span>
                <span className="en">News</span>
              </Link>
              <Link
                to="/summit"
                className="mb-2 block text-[13px] font-light text-[rgba(245,245,243,0.4)] no-underline transition-colors duration-200 hover:text-bg"
              >
                Summit 2027
              </Link>
              <Link
                to="/workshops"
                className="mb-2 block text-[13px] font-light text-[rgba(245,245,243,0.4)] no-underline transition-colors duration-200 hover:text-bg"
              >
                <span className="cs">Workshopy</span>
                <span className="en">Workshops</span>
              </Link>
              <Link
                to="/events"
                className="mb-2 block text-[13px] font-light text-[rgba(245,245,243,0.4)] no-underline transition-colors duration-200 hover:text-bg"
              >
                <span className="cs">Akce</span>
                <span className="en">Events</span>
              </Link>
              <Link
                to="/about#partners"
                className="mb-2 block text-[13px] font-light text-[rgba(245,245,243,0.4)] no-underline transition-colors duration-200 hover:text-bg"
              >
                <span className="cs">Partneři</span>
                <span className="en">Partners</span>
              </Link>
              </div>
            </details>
            <details className="footer-acc" open>
              <summary>
                <h4 className="cs mb-3.5 font-mono text-[10px] font-bold tracking-[2px] text-[rgba(245,245,243,0.88)] uppercase">
                Kontakt
              </h4>
              <h4 className="en mb-3.5 font-mono text-[10px] font-bold tracking-[2px] text-[rgba(245,245,243,0.88)] uppercase">
                Contact
              </h4>
                <svg className="footer-acc__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>
              </summary>
              <div className="footer-acc__body">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mb-2 block text-[13px] font-light text-[rgba(245,245,243,0.4)] no-underline transition-colors duration-200 hover:text-bg"
              >
                {CONTACT_EMAIL}
              </a>
              <Link
                to="/about#contacts"
                className="mb-2 block text-[13px] font-light text-[rgba(245,245,243,0.4)] no-underline transition-colors duration-200 hover:text-bg"
              >
                <span className="cs">Kontakty</span>
                <span className="en">Contacts</span>
              </Link>
              <Link
                to="/join"
                className="mb-2 block text-[13px] font-light text-[rgba(245,245,243,0.4)] no-underline transition-colors duration-200 hover:text-bg"
              >
                <span className="cs">Spolupráce</span>
                <span className="en">Collaborate With Us</span>
              </Link>
              <Link
                to="/apply"
                className="mb-2 block text-[13px] font-light text-[rgba(245,245,243,0.4)] no-underline transition-colors duration-200 hover:text-bg"
              >
                <span className="cs">Přidejte se k nám</span>
                <span className="en">Join Us</span>
              </Link>
              <Link
                to="/newsletter"
                className="mb-2 block text-[13px] font-light text-[rgba(245,245,243,0.4)] no-underline transition-colors duration-200 hover:text-bg"
              >
                <span className="cs">Newsletter</span>
                <span className="en">Newsletter</span>
              </Link>
              </div>
            </details>
            <details className="footer-acc" open>
              <summary>
                <h4 className="cs mb-3.5 font-mono text-[10px] font-bold tracking-[2px] text-[rgba(245,245,243,0.88)] uppercase">
                Sociální sítě
              </h4>
              <h4 className="en mb-3.5 font-mono text-[10px] font-bold tracking-[2px] text-[rgba(245,245,243,0.88)] uppercase">
                Social
              </h4>
                <svg className="footer-acc__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>
              </summary>
              <div className="footer-acc__body">
              <a
                href={instagramUrl}
                className="mb-2 flex items-center gap-2 text-[13px] font-light text-[rgba(245,245,243,0.4)] no-underline transition-colors duration-200 hover:text-bg"
              >
                <IconInstagram />
                Instagram
              </a>
              <a
                href={TIKTOK_URL}
                className="mb-2 flex items-center gap-2 text-[13px] font-light text-[rgba(245,245,243,0.4)] no-underline transition-colors duration-200 hover:text-bg"
              >
                <IconTikTok />
                TikTok
              </a>
              {/*  
              <a
                href="#"
                className="mb-2 flex items-center gap-2 text-[13px] font-light text-[rgba(245,245,243,0.4)] no-underline transition-colors duration-200 hover:text-bg"
              >
                <IconLinkedIn />
                LinkedIn
              </a>
              */}
              </div>
            </details>
          </div>
        </div>
        <div className="mb-6 font-mono text-[10px] font-light leading-relaxed text-[rgba(245,245,243,0.25)] max-[640px]:mb-4">
          <div>{ORGANIZATION.name}</div>
          <div>{ORGANIZATION.address}</div>
          <div>
            <span className="cs">IČO: {ORGANIZATION.ico}</span>
            <span className="en">Company ID (IČO): {ORGANIZATION.ico}</span>
          </div>
          <div className="cs mt-1 max-w-[720px]">
            {ORGANIZATION.registrationCs}
          </div>
          <div className="en mt-1 max-w-[720px]">
            {ORGANIZATION.registrationEn}
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-2">
          <div className="font-mono text-[11px] font-light text-[rgba(245,245,243,0.3)]">
            © 2026 {ORGANIZATION.name}
          </div>
          <div className="flex items-center gap-5 max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-2">
            <Link
              to="/privacy"
              className="font-mono text-[11px] font-light text-[rgba(245,245,243,0.35)] no-underline transition-colors duration-200 hover:text-bg"
            >
              <span className="cs">Ochrana osobních údajů</span>
              <span className="en">Privacy Policy</span>
            </Link>
            <div className="font-mono text-[10px] tracking-[2px] text-[rgba(245,245,243,0.45)] uppercase shrink-0">
              CEE Youth Platform
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}