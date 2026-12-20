import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../../context/LangContext';
import { MAX_GUESTS } from '../../../shared/lectureRegister.js';
import { CONTACT_EMAIL } from '../../utils/socialLinks';

const API_URL = '/api/lecture-register';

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
  type = 'text',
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
    <div className={`field${invalid ? ' is-invalid' : ''}`}>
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

export function LectureRegisterForm() {
  const { isEn } = useLang();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [guests, setGuests] = useState('1');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [invalid, setInvalid] = useState([]);
  const [status, setStatus] = useState('idle');

  const isInvalid = (field) => invalid.includes(field);

  async function onSubmit(event) {
    event.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    setInvalid([]);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName,
          guests,
          email,
          consent,
          lang: isEn ? 'en' : 'cs',
          _gotcha: honeypot,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setInvalid(Array.isArray(data.fields) ? data.fields : []);
        setStatus('error');
        return;
      }
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div
        id="registrace"
        className="challenge-register challenge-register--success apply-page inquiry-embed"
        role="status"
      >
        <div className="run-register-success">
          <SuccessMark />
          <p className="run-register-success__title">
            <span className="cs">Jste na seznamu</span>
            <span className="en">You’re on the list</span>
          </p>
          <p className="run-register-success__lede">
            <span className="cs">
              Registraci jsme přijali. Potvrzení přijde na e-mail. Uvidíme se 5. února v KUMSTu.
            </span>
            <span className="en">
              The registration is in. A confirmation is on its way by email. See you on 5 February at KUMST.
            </span>
          </p>
        </div>
      </div>
    );
  }

  const closed = isInvalid('closed');

  return (
    <div id="registrace" className="challenge-register apply-page inquiry-embed">
      <p className="challenge-register__eyebrow">KUMST Brno</p>
      <p className="challenge-register__title">
        <span className="cs">Registrovat se</span>
        <span className="en">Register</span>
      </p>
      <p className="challenge-register__lede">
        <span className="cs">
          Vstup je zdarma, kapacita sálu je omezená. Přihlaste se za sebe, nebo i za doprovod.
          Na jednu registraci jde zapsat nejvýš {MAX_GUESTS} osob.
        </span>
        <span className="en">
          Entry is free and hall capacity is limited. Register yourself, or include people coming
          with you. One form can cover up to {MAX_GUESTS} people.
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
            id="lecture-first-name"
            labelCs="Jméno *"
            labelEn="First name *"
            value={firstName}
            onChange={setFirstName}
            autoComplete="given-name"
            placeholder="Jana"
            invalid={isInvalid('firstName')}
          />
          <TextField
            id="lecture-last-name"
            labelCs="Příjmení *"
            labelEn="Last name *"
            value={lastName}
            onChange={setLastName}
            autoComplete="family-name"
            placeholder="Nováková"
            invalid={isInvalid('lastName')}
          />
        </div>

        <div className="field-row">
          <div className={`field${isInvalid('guests') ? ' is-invalid' : ''}`}>
            <FieldLabel htmlFor="lecture-guests" cs="Počet osob *" en="Number of people *" />
            <input
              id="lecture-guests"
              name="guests"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={guests}
              onChange={(event) =>
                setGuests(event.target.value.replace(/\D/g, '').slice(0, 2))
              }
              required
              aria-invalid={isInvalid('guests') || undefined}
              placeholder="1"
            />
          </div>
          <TextField
            id="lecture-email"
            type="email"
            labelCs="E-mail *"
            labelEn="Email *"
            value={email}
            onChange={setEmail}
            autoComplete="email"
            placeholder="jana@email.cz"
            invalid={isInvalid('email')}
          />
        </div>

        <label className={`inquiry-consent${isInvalid('consent') ? ' is-invalid' : ''}`} htmlFor="lecture-consent">
          <input
            id="lecture-consent"
            type="checkbox"
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            required
          />
          <span>
            <span className="cs">
              Souhlasím se zpracováním údajů v registraci za účelem organizace večera podle{' '}
              <Link to="/privacy">Zásad ochrany osobních údajů</Link>. *
            </span>
            <span className="en">
              I agree to the processing of the details in this form so the evening can be organised,
              as described in the <Link to="/privacy">Privacy Policy</Link>. *
            </span>
          </span>
        </label>

        {status === 'error' ? (
          <p className="challenge-register__error" role="alert">
            <span className="cs">
              {closed
                ? 'Registrace skončila 5. února 2027 v 17:00.'
                : invalid.length
                  ? 'Zkontrolujte červeně označená pole a zkuste to znovu.'
                  : `Registraci se nepodařilo odeslat. Zkuste to znovu, nebo napište na ${CONTACT_EMAIL}.`}
            </span>
            <span className="en">
              {closed
                ? 'Registration closed on 5 February 2027 at 17:00.'
                : invalid.length
                  ? 'Check the fields marked in red and try again.'
                  : `The registration could not be sent. Try again, or email ${CONTACT_EMAIL}.`}
            </span>
          </p>
        ) : null}

        <button
          type="submit"
          className="btn-p disabled:cursor-wait disabled:opacity-60"
          disabled={status === 'sending' || closed}
        >
          <span className="cs">{status === 'sending' ? 'Odesíláme…' : 'Registrovat se'}</span>
          <span className="en">{status === 'sending' ? 'Sending…' : 'Register'}</span>
        </button>
      </form>
    </div>
  );
}
