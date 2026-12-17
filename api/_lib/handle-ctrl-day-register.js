import {
  normalizeCtrlDayRegistration,
  validateCtrlDayRegistration,
} from '../../shared/ctrlDayRegister.js';
import { getCtrlDaySheetsWebhookUrl } from './env.js';
import {
  buildCtrlDayRegisterConfirmationEmail,
  buildCtrlDayRegisterOrgEmail,
  sendEmail,
} from './send-email.js';
import { appendSheetRow, sheetsFailed } from './sheets-webhook.js';

function badRequest(message, fields) {
  const error = new Error(message);
  error.status = 400;
  error.fields = fields;
  return error;
}

function sheetCount(registration) {
  return registration.kind === 'school' ? registration.studentCount : 1;
}

function deliverEmails(registration, lang) {
  return Promise.all([
    sendEmail(buildCtrlDayRegisterOrgEmail(registration)).catch((error) => {
      console.error('CTRL Day register org email failed:', error);
      throw error;
    }),
    sendEmail(buildCtrlDayRegisterConfirmationEmail(registration, lang)).catch((error) => {
      console.error('CTRL Day register confirmation email failed:', error);
    }),
  ]);
}

export async function handleCtrlDayRegisterSubmission(body = {}, { defer } = {}) {
  if (body._gotcha) {
    return { ok: true };
  }

  const registration = normalizeCtrlDayRegistration(body);
  const check = validateCtrlDayRegistration(registration);
  if (!check.ok) {
    throw badRequest('Invalid registration', check.fields);
  }

  const count = sheetCount(registration);
  const webhookUrl = getCtrlDaySheetsWebhookUrl();

  if (webhookUrl) {
    await appendSheetRow(
      webhookUrl,
      {
        kind: registration.kind === 'school' ? 'Škola' : 'Student',
        name: registration.name,
        email: registration.email,
        phone: registration.phone,
        school: registration.school,
        city: registration.city,
        count,
        students: registration.kind === 'school' ? String(count) : registration.name,
        note: registration.note,
      },
      'CTRL Day register',
    );
  }

  const lang = body.lang === 'en' ? 'en' : 'cs';
  const delivery = deliverEmails(registration, lang).then(([orgResult]) => orgResult);

  if (!webhookUrl) {
    try {
      await delivery;
    } catch {
      throw sheetsFailed('Registration could not be saved');
    }
    return { ok: true, stored: 'email' };
  }

  if (typeof defer === 'function') {
    defer(delivery.catch(() => {}));
  } else {
    await delivery.catch(() => {});
  }

  return { ok: true, stored: 'sheet' };
}
