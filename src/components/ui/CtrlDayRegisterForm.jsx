import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../../context/LangContext';
import { MAX_GROUP_STUDENTS } from '../../../shared/ctrlDayRegister.js';
import { CONTACT_EMAIL } from '../../utils/socialLinks';

const API_URL = '/api/ctrl-day-register';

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

export function CtrlDayRegisterForm() {
  const { isEn } = useLang();
  const [kind, setKind] = useState('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [school, setSchool] = useState('');
  const [city, setCity] = useState('');
  const [students, setStudents] = useState('');
  const [note, setNote] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [invalid, setInvalid] = useState([]);
  const [status, setStatus] = useState('idle');

  const isInvalid = (field) => invalid.includes(field);
  const isSchool = kind === 'school';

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
          kind,
          name,
          email,
          phone,
          school,
          city,
          students: isSchool ? students : '',
          note,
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
              Přihlášku jsme přijali. Potvrzení přijde na e-mail. Uvidíme se 19. ledna v aule na Cejlu.
            </span>
            <span className="en">
              The registration is in. A confirmation is on its way by email. See you on 19 January in the hall on Cejl.
            </span>
          </p>
        </div>
      </div>
    );
  }

  const closed = isInvalid('closed');

  return (
    <div className="challenge-register apply-page inquiry-embed">
      <p className="challenge-register__eyebrow">CTRL Day</p>
      <p className="challenge-register__title">
        <span className="cs">Registrovat se</span>
        <span className="en">Register</span>
      </p>
      <p className="challenge-register__lede">
        <span className="cs">
          Přihlásit se můžeš sám za sebe, nebo jako škola se skupinou studentů a pedagogickým
          doprovodem. Účast je zdarma, míst je 130 a registrace končí 5. ledna 2027.
        </span>
        <span className="en">
          Register yourself, or register a school group with a teacher. Entry is free, there are
          130 places, and registration closes on 5 January 2027.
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

        <div className={`field${isInvalid('kind') ? ' is-invalid' : ''}`}>
          <span className="ctrl-day-kind__label" id="ctrl-day-kind-label">
            <span className="cs">Přihlašuji *</span>
            <span className="en">Registering *</span>
          </span>
          <div
            className="radio-cards radio-cards--pair"
            role="radiogroup"
            aria-labelledby="ctrl-day-kind-label"
          >
            {[
              ['student', 'Sebe', 'Myself'],
              ['school', 'Skupinu ze školy', 'A school group'],
            ].map(([value, cs, en]) => (
              <div
                key={value}
                className={`radio-card${kind === value ? ' selected' : ''}`}
                role="radio"
                aria-checked={kind === value}
                tabIndex={0}
                onClick={() => setKind(value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setKind(value);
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
          id="ctrl-day-name"
          labelCs={isSchool ? 'Kontaktní osoba *' : 'Jméno a příjmení *'}
          labelEn={isSchool ? 'Contact person *' : 'Full name *'}
          value={name}
          onChange={setName}
          autoComplete="name"
          placeholder={isEn ? 'Jan Novák' : 'Jan Novák'}
          invalid={isInvalid('name')}
        />

        <div className="field-row">
          <TextField
            id="ctrl-day-email"
            type="email"
            labelCs="E-mail *"
            labelEn="Email *"
            value={email}
            onChange={setEmail}
            autoComplete="email"
            placeholder="jan@skola.cz"
            invalid={isInvalid('email')}
          />
          <TextField
            id="ctrl-day-phone"
            type="tel"
            labelCs="Telefon *"
            labelEn="Phone *"
            value={phone}
            onChange={setPhone}
            autoComplete="tel"
            inputMode="tel"
            placeholder="+420 777 000 000"
            invalid={isInvalid('phone')}
          />
        </div>

        <div className="field-row">
          <TextField
            id="ctrl-day-school"
            labelCs="Škola *"
            labelEn="School *"
            value={school}
            onChange={setSchool}
            autoComplete="organization"
            placeholder="Gymnázium Brno, Vídeňská"
            invalid={isInvalid('school')}
          />
          <TextField
            id="ctrl-day-city"
            labelCs="Město *"
            labelEn="City *"
            value={city}
            onChange={setCity}
            autoComplete="address-level2"
            placeholder="Brno"
            invalid={isInvalid('city')}
          />
        </div>

        {isSchool ? (
          <div className={`field${isInvalid('students') ? ' is-invalid' : ''}`}>
            <FieldLabel
              htmlFor="ctrl-day-students"
              cs="Počet studentů *"
              en="Number of students *"
            />
            <input
              id="ctrl-day-students"
              name="students"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={students}
              onChange={(event) =>
                setStudents(event.target.value.replace(/\D/g, '').slice(0, 2))
              }
              required
              aria-invalid={isInvalid('students') || undefined}
              placeholder="12"
            />
            <p className="challenge-register__hint">
              <span className="cs">
                Napište jen počet, nejvýš {MAX_GROUP_STUDENTS} studentů v jedné přihlášce.
                Kontaktní osoba je pedagogický doprovod.
              </span>
              <span className="en">
                Enter only the number, up to {MAX_GROUP_STUDENTS} students on one form. The
                contact person is the teacher coming with the group.
              </span>
            </p>
          </div>
        ) : null}

        <div className="field">
          <FieldLabel htmlFor="ctrl-day-note" cs="Poznámka" en="Note" />
          <textarea
            id="ctrl-day-note"
            name="note"
            rows={3}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder={
              isEn
                ? 'Class, anything we should know…'
                : 'Třída, cokoli, co máme vědět…'
            }
          />
        </div>

        <label className={`inquiry-consent${isInvalid('consent') ? ' is-invalid' : ''}`} htmlFor="ctrl-day-consent">
          <input
            id="ctrl-day-consent"
            type="checkbox"
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            required
          />
          <span>
            <span className="cs">
              Souhlasím se zpracováním údajů v přihlášce za účelem organizace CTRL Day podle{' '}
              <Link to="/privacy">Zásad ochrany osobních údajů</Link>. *
            </span>
            <span className="en">
              I agree to the processing of the details in this form so CTRL Day can be organised,
              as described in the <Link to="/privacy">Privacy Policy</Link>. *
            </span>
          </span>
        </label>

        {status === 'error' ? (
          <p className="challenge-register__error" role="alert">
            <span className="cs">
              {closed
                ? 'Registrace skončila 5. ledna 2027.'
                : invalid.length
                  ? 'Zkontrolujte červeně označená pole a zkuste to znovu.'
                  : `Přihlášku se nepodařilo odeslat. Zkuste to znovu, nebo napište na ${CONTACT_EMAIL}.`}
            </span>
            <span className="en">
              {closed
                ? 'Registration closed on 5 January 2027.'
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
