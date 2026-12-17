import { internshipRole, normalizeInternshipApplication, validateInternshipApplication } from "../../shared/internshipApply.js";
import {
  buildInternshipApplyConfirmationEmail,
  buildInternshipApplyOrgEmail,
  sendEmail,
} from "./send-email.js";

function badRequest(message, fields) {
  const error = new Error(message);
  error.status = 400;
  error.fields = fields;
  return error;
}

function safeFilename(name) {
  const base = String(name).split(/[/\\]/).pop() || "cv";
  const cleaned = base.replace(/[^\w.\-() +áčďéěíňóřšťúůýžÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ]/g, "").slice(0, 80);
  return cleaned || "cv.pdf";
}

export async function handleInternshipApply(body = {}) {
  if (body._gotcha) {
    return { ok: true };
  }

  const application = normalizeInternshipApplication(body);
  const check = validateInternshipApplication(application);
  if (!check.ok) {
    throw badRequest("Invalid application", check.fields);
  }

  const role = internshipRole(application.role);
  const lang = body.lang === "en" ? "en" : "cs";

  await sendEmail({
    ...buildInternshipApplyOrgEmail(application, role),
    attachments: [
      {
        filename: safeFilename(application.cv.name),
        content: application.cv.data,
      },
    ],
  });

  try {
    await sendEmail(buildInternshipApplyConfirmationEmail(application, role, lang));
  } catch (error) {
    console.error("Internship apply confirmation email failed:", error);
  }

  return { ok: true, stored: "email" };
}
