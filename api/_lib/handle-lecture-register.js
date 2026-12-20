import {
  normalizeLectureRegistration,
  validateLectureRegistration,
} from '../../shared/lectureRegister.js';
import { getLectureSheetsWebhookUrl } from './env.js';
import {
  buildLectureRegisterConfirmationEmail,
  buildLectureRegisterOrgEmail,
  sendEmail,
} from './send-email.js';
import { appendSheetRow, sheetsFailed } from './sheets-webhook.js';

function badRequest(message, fields) {
  const error = new Error(message);
  error.status = 400;
  error.fields = fields;
  return error;
}

function deliverEmails(registration, lang) {
  return Promise.all([
    sendEmail(buildLectureRegisterOrgEmail(registration)).catch((error) => {
      console.error('Lecture register org email failed:', error);
      throw error;
    }),
    sendEmail(buildLectureRegisterConfirmationEmail(registration, lang)).catch((error) => {
      console.error('Lecture register confirmation email failed:', error);
    }),
  ]);
}

export async function handleLectureRegisterSubmission(body = {}, { defer } = {}) {
  if (body._gotcha) {
    return { ok: true };
  }

  const registration = normalizeLectureRegistration(body);
  const check = validateLectureRegistration(registration);
  if (!check.ok) {
    throw badRequest('Invalid registration', check.fields);
  }

  const webhookUrl = getLectureSheetsWebhookUrl();

  if (webhookUrl) {
    await appendSheetRow(
      webhookUrl,
      {
        firstName: registration.firstName,
        lastName: registration.lastName,
        email: registration.email,
        count: registration.guestCount,
      },
      'Lecture register',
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
