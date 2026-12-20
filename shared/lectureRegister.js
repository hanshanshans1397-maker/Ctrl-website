export const MAX_GUESTS = 10;
export const REGISTRATION_CLOSES_AT = Date.parse('2027-02-05T17:00:00+01:00');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value, max = 200) {
  return String(value ?? '').trim().slice(0, max);
}

export function parseGuestCount(raw) {
  const text = String(raw ?? '').trim();
  if (!/^\d+$/.test(text)) return null;
  const count = Number(text);
  return Number.isSafeInteger(count) ? count : null;
}

export function registrationIsClosed(now = Date.now()) {
  return now > REGISTRATION_CLOSES_AT;
}

export function normalizeLectureRegistration(body = {}) {
  return {
    firstName: clean(body.firstName, 80),
    lastName: clean(body.lastName, 80),
    email: clean(body.email, 160),
    guestCount: parseGuestCount(body.guests),
    consent: body.consent === true || body.consent === 'true' || body.consent === 'on',
  };
}

export function validateLectureRegistration(registration, now = Date.now()) {
  if (registrationIsClosed(now)) {
    return { ok: false, fields: ['closed'] };
  }

  const fields = [];

  if (registration.firstName.length < 2) fields.push('firstName');
  if (registration.lastName.length < 2) fields.push('lastName');
  if (!EMAIL_RE.test(registration.email)) fields.push('email');

  const count = registration.guestCount;
  if (!Number.isInteger(count) || count < 1 || count > MAX_GUESTS) {
    fields.push('guests');
  }

  if (!registration.consent) fields.push('consent');

  return { ok: fields.length === 0, fields };
}
