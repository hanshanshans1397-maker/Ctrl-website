import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  INTERNSHIP_ROLES,
  MAX_CV_BYTES,
  MIN_MOTIVATION,
} from "../../../shared/internshipApply.js";
import { useLang } from "../../context/LangContext";
import { CONTACT_EMAIL } from "../../utils/socialLinks";
import { FormSelect } from "./FormSelect";

const API_URL = "/api/internship-apply";
const CV_EXT = /\.(pdf|doc|docx)$/i;

function FieldLabel({ htmlFor, cs, en }) {
  return (
    <label htmlFor={htmlFor}>
      <span className="cs">{cs}</span>
      <span className="en">{en}</span>
    </label>
  );
}

function TextField({
  id,
  type = "text",
  labelCs,
  labelEn,
  value,
  onChange,
  autoComplete,
  placeholder,
  invalid,
  inputMode,
}) {
  return (
    <div className={`field${invalid ? " is-invalid" : ""}`}>
      <FieldLabel htmlFor={id} cs={labelCs} en={labelEn} />
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        inputMode={inputMode}
        aria-invalid={invalid || undefined}
        required
      />
    </div>
  );
}

function SuccessMark() {
  return (
    <div className="run-register-success__mark" aria-hidden="true">
      <span className="run-register-success__ripple run-register-success__ripple--1" />
      <span className="run-register-success__ripple run-register-success__ripple--2" />
      <svg viewBox="0 0 56 56" fill="none">
        <circle className="run-register-success__ring" cx="28" cy="28" r="26" />
        <path
          className="run-register-success__check"
          d="M16 28.5l8 8 16-17"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result ?? "");
      const comma = result.indexOf(",");
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export function InternshipApplyForm() {
  const { isEn } = useLang();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [school, setSchool] = useState("");
  const [field, setField] = useState("");
  const [year, setYear] = useState("");
  const [level, setLevel] = useState("secondary");
  const [role, setRole] = useState("");
  const [motivation, setMotivation] = useState("");
  const [cv, setCv] = useState(null);
  const [cvNote, setCvNote] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [invalid, setInvalid] = useState([]);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    function onRole(event) {
      if (typeof event.detail === "string") setRole(event.detail);
    }
    window.addEventListener("ctrl-internship-role", onRole);
    return () => window.removeEventListener("ctrl-internship-role", onRole);
  }, []);

  const isInvalid = (name) => invalid.includes(name);

  async function onCv(event) {
    const file = event.target.files?.[0];
    setCvNote("");
    if (!file) {
      setCv(null);
      return;
    }
    if (!CV_EXT.test(file.name) || file.size > MAX_CV_BYTES || file.size < 32) {
      setCv(null);
      setCvNote(file.size > MAX_CV_BYTES ? "size" : "type");
      event.target.value = "";
      return;
    }
    try {
      const data = await readFile(file);
      setCv({ name: file.name, type: file.type, data });
    } catch {
      setCv(null);
      setCvNote("type");
    }
  }

  async function onSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setInvalid([]);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          school,
          field,
          year,
          level,
          role,
          motivation,
          cv,
          consent,
          lang: isEn ? "en" : "cs",
          _gotcha: honeypot,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setInvalid(Array.isArray(data.fields) ? data.fields : []);
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        id="registrace"
        className="challenge-register challenge-register--success apply-page inquiry-embed"
        role="status"
      >
        <div className="run-register-success">
          <SuccessMark />
          <p className="run-register-success__title">
            <span className="cs">Přihláška je u nás</span>
            <span className="en">Your application is in</span>
          </p>
          <p className="run-register-success__lede">
            <span className="cs">
              Životopis i motivaci máme. Potvrzení přijde na e-mail. Když postoupíte dál, ozveme se
              s termínem pohovoru.
            </span>
            <span className="en">
              We have your CV and motivation letter. A confirmation is on its way by email. If you
              move forward, we will write with a time for an interview.
            </span>
          </p>
        </div>
      </div>
    );
  }

  const roleOptions = INTERNSHIP_ROLES.map((item, index) => ({
    value: item.id,
    label: `${String(index + 1).padStart(2, "0")}  ${item.name}`,
  }));

  return (
    <div id="registrace" className="challenge-register apply-page inquiry-embed">
      <p className="challenge-register__eyebrow">Internship Programme 2026/2027</p>
      <p className="challenge-register__title">
        <span className="cs">Přihláška do výběrového řízení</span>
        <span className="en">Apply for the selection</span>
      </p>
      <p className="challenge-register__lede">
        <span className="cs">
          Stačí údaje o škole, preferovaná oblast, životopis a krátká motivace. Předchozí praxe
          není podmínka.
        </span>
        <span className="en">
          School details, the field you want, a CV and a short letter. Earlier work experience is
          not required.
        </span>
      </p>

      <form onSubmit={onSubmit} noValidate>
        <label className="apply-honeypot">
          <span>Company</span>
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </label>

        <div className="field-row">
          <TextField
            id="internship-first-name"
            labelCs="Jméno *"
            labelEn="First name *"
            value={firstName}
            onChange={setFirstName}
            autoComplete="given-name"
            placeholder="Jana"
            invalid={isInvalid("firstName")}
          />
          <TextField
            id="internship-last-name"
            labelCs="Příjmení *"
            labelEn="Last name *"
            value={lastName}
            onChange={setLastName}
            autoComplete="family-name"
            placeholder="Nováková"
            invalid={isInvalid("lastName")}
          />
        </div>

        <div className="field-row">
          <TextField
            id="internship-email"
            type="email"
            labelCs="E-mail *"
            labelEn="Email *"
            value={email}
            onChange={setEmail}
            autoComplete="email"
            placeholder="jana@skola.cz"
            invalid={isInvalid("email")}
          />
          <TextField
            id="internship-phone"
            type="tel"
            labelCs="Telefon *"
            labelEn="Phone *"
            value={phone}
            onChange={setPhone}
            autoComplete="tel"
            placeholder="+420 777 000 000"
            inputMode="tel"
            invalid={isInvalid("phone")}
          />
        </div>

        <div className={`field${isInvalid("level") ? " is-invalid" : ""}`}>
          <span className="ctrl-day-kind__label" id="internship-level-label">
            <span className="cs">Studium *</span>
            <span className="en">Studies *</span>
          </span>
          <div
            className="radio-cards radio-cards--pair"
            role="radiogroup"
            aria-labelledby="internship-level-label"
          >
            {[
              ["secondary", "Střední škola", "Secondary school"],
              ["university", "Vysoká škola", "University"],
            ].map(([value, cs, en]) => (
              <div
                key={value}
                className={`radio-card${level === value ? " selected" : ""}`}
                role="radio"
                aria-checked={level === value}
                tabIndex={0}
                onClick={() => setLevel(value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setLevel(value);
                  }
                }}
              >
                <div className="radio-dot" aria-hidden="true" />
                <div className="radio-text">
                  <strong>
                    <span className="cs">{cs}</span>
                    <span className="en">{en}</span>
                  </strong>
                </div>
              </div>
            ))}
          </div>
        </div>

        <TextField
          id="internship-school"
          labelCs="Škola *"
          labelEn="School *"
          value={school}
          onChange={setSchool}
          autoComplete="organization"
          placeholder="Gymnázium Brno, Vídeňská"
          invalid={isInvalid("school")}
        />

        <div className="field-row">
          <TextField
            id="internship-field"
            labelCs="Obor *"
            labelEn="Field of study *"
            value={field}
            onChange={setField}
            placeholder={isEn ? "International relations" : "Mezinárodní vztahy"}
            invalid={isInvalid("field")}
          />
          <TextField
            id="internship-year"
            labelCs="Ročník *"
            labelEn="Year *"
            value={year}
            onChange={setYear}
            placeholder={isEn ? "3rd year" : "3. ročník"}
            invalid={isInvalid("year")}
          />
        </div>

        <div className={`field${isInvalid("role") ? " is-invalid" : ""}`}>
          <FieldLabel htmlFor="internship-role" cs="Oblast praxe *" en="Placement *" />
          <FormSelect
            id="internship-role"
            value={role}
            onChange={setRole}
            options={roleOptions}
            placeholder={isEn ? "Choose a field" : "Vyberte oblast"}
            invalid={isInvalid("role")}
          />
        </div>

        <div className={`field${isInvalid("motivation") ? " is-invalid" : ""}`}>
          <FieldLabel htmlFor="internship-motivation" cs="Motivace *" en="Motivation *" />
          <textarea
            id="internship-motivation"
            name="motivation"
            rows={6}
            value={motivation}
            onChange={(event) => setMotivation(event.target.value)}
            required
            minLength={MIN_MOTIVATION}
            aria-invalid={isInvalid("motivation") || undefined}
            placeholder={
              isEn
                ? "Why this field, and what you want to learn."
                : "Proč právě tahle oblast a co se chcete naučit."
            }
          />
          <p className="challenge-register__hint">
            <span className="cs">Krátký dopis, aspoň pár vět. Uveďte v něm i preferovanou oblast.</span>
            <span className="en">A short letter, a few sentences at least. Name the field you prefer.</span>
          </p>
        </div>

        <div className={`field${isInvalid("cv") || cvNote ? " is-invalid" : ""}`}>
          <FieldLabel htmlFor="internship-cv" cs="Životopis *" en="CV *" />
          <div className="internship-file">
            <input
              id="internship-cv"
              name="cv"
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={onCv}
              aria-invalid={isInvalid("cv") || Boolean(cvNote) || undefined}
            />
            <span className="internship-file__face">
              <span className="internship-file__name">
                {cv?.name ?? (isEn ? "PDF, DOC or DOCX, up to 1.5 MB" : "PDF, DOC nebo DOCX, do 1,5 MB")}
              </span>
              <span className="internship-file__action">
                <span className="cs">{cv ? "Změnit" : "Nahrát"}</span>
                <span className="en">{cv ? "Change" : "Upload"}</span>
              </span>
            </span>
          </div>
          {cvNote ? (
            <p className="challenge-register__hint">
              <span className="cs">
                {cvNote === "size"
                  ? "Soubor je větší než 1,5 MB. Zkuste ho zmenšit."
                  : "Pošlete životopis jako PDF, DOC nebo DOCX."}
              </span>
              <span className="en">
                {cvNote === "size"
                  ? "The file is over 1.5 MB. Try a smaller one."
                  : "Send the CV as a PDF, DOC or DOCX."}
              </span>
            </p>
          ) : null}
        </div>

        <label className={`inquiry-consent${isInvalid("consent") ? " is-invalid" : ""}`} htmlFor="internship-consent">
          <input
            id="internship-consent"
            type="checkbox"
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            required
          />
          <span>
            <span className="cs">
              Souhlasím se zpracováním údajů v přihlášce za účelem výběrového řízení odborné praxe
              podle <Link to="/privacy">Zásad ochrany osobních údajů</Link>. *
            </span>
            <span className="en">
              I agree to the processing of these details for the internship selection, as described
              in the <Link to="/privacy">Privacy Policy</Link>. *
            </span>
          </span>
        </label>

        {status === "error" ? (
          <p className="challenge-register__error" role="alert">
            <span className="cs">
              {invalid.length
                ? "Zkontrolujte červeně označená pole a zkuste to znovu."
                : `Přihlášku se nepodařilo odeslat. Zkuste to znovu, nebo napište na ${CONTACT_EMAIL}.`}
            </span>
            <span className="en">
              {invalid.length
                ? "Check the fields marked in red and try again."
                : `The application could not be sent. Try again, or email ${CONTACT_EMAIL}.`}
            </span>
          </p>
        ) : null}

        <button
          type="submit"
          className="btn-p disabled:cursor-wait disabled:opacity-60"
          disabled={status === "sending"}
        >
          <span className="cs">{status === "sending" ? "Odesíláme…" : "Odeslat přihlášku"}</span>
          <span className="en">{status === "sending" ? "Sending…" : "Submit application"}</span>
        </button>
      </form>
    </div>
  );
}
