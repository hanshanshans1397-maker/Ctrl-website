export const MAX_GROUP_STUDENTS = 40;
export const REGISTRATION_CLOSES_AT = Date.parse('2027-01-05T23:59:59+01:00');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value, max = 200) {
  return String(value ?? '').trim().slice(0, max);
}

export function parseStudentNames(raw) {
  return String(raw ?? '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export function registrationIsClosed(now = Date.now()) {
  return now > REGISTRATION_CLOSES_AT;
}

export function normalizeCtrlDayRegistration(body = {}) {
  const kind = body.kind === 'school' ? 'school' : 'student';
  const students = parseStudentNames(body.students).slice(0, MAX_GROUP_STUDENTS + 8);
  return {
    kind,
    name: clean(body.name, 120),
    email: clean(body.email, 160),
    phone: clean(body.phone, 40),
    school: clean(body.school, 160),
    city: clean(body.city, 80),
    students: kind === 'school' ? students : [],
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

  if (
    registration.kind === 'school' &&
    (registration.students.length < 1 ||
      registration.students.length > MAX_GROUP_STUDENTS ||
      registration.students.some((name) => name.length < 2))
  ) {
    fields.push('students');
  }

  if (!registration.consent) fields.push('consent');

  return { ok: fields.length === 0, fields };
}
