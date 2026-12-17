export const MAX_GROUP_STUDENTS = 40;
export const REGISTRATION_CLOSES_AT = Date.parse('2027-01-05T23:59:59+01:00');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value, max = 200) {
  return String(value ?? '').trim().slice(0, max);
}

export function parseStudentCount(raw) {
  const text = String(raw ?? '').trim();
  if (!/^\d+$/.test(text)) return null;
  const count = Number(text);
  return Number.isSafeInteger(count) ? count : null;
}

export function registrationIsClosed(now = Date.now()) {
  return now > REGISTRATION_CLOSES_AT;
}

export function normalizeCtrlDayRegistration(body = {}) {
  const kind = body.kind === 'school' ? 'school' : 'student';
  return {
    kind,
    name: clean(body.name, 120),
    email: clean(body.email, 160),
    phone: clean(body.phone, 40),
    school: clean(body.school, 160),
    city: clean(body.city, 80),
    studentCount: kind === 'school' ? parseStudentCount(body.students) : 1,
    note: clean(body.note, 800),
    consent: body.consent === true || body.consent === 'true' || body.consent === 'on',
  };
}

export function validateCtrlDayRegistration(registration, now = Date.now()) {
  if (registrationIsClosed(now)) {
    return { ok: false, fields: ['closed'] };
  }

  const fields = [];

  if (registration.kind !== 'student' && registration.kind !== 'school') fields.push('kind');
  if (registration.name.length < 2) fields.push('name');
  if (registration.school.length < 2) fields.push('school');
  if (registration.city.length < 2) fields.push('city');
  if (!EMAIL_RE.test(registration.email)) fields.push('email');

  const digits = registration.phone.replace(/\D/g, '');
  if (digits.length < 9 || digits.length > 15) fields.push('phone');

  if (registration.kind === 'school') {
    const count = registration.studentCount;
    if (!Number.isInteger(count) || count < 1 || count > MAX_GROUP_STUDENTS) {
      fields.push('students');
    }
  }

  if (!registration.consent) fields.push('consent');

  return { ok: fields.length === 0, fields };
}
