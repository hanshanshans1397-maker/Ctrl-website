export const MAX_CV_BYTES = 1_500_000;
export const MIN_MOTIVATION = 40;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CV_EXT = /\.(pdf|doc|docx)$/i;
const CV_MIMES = new Set([
  "",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/octet-stream",
]);

export const INTERNSHIP_ROLES = [
  {
    id: "it",
    name: "IT & Cybersecurity Intern",
    cs: "Programování, sítě a digitální bezpečnost.",
    en: "Programming, networks and digital security.",
  },
  {
    id: "media",
    name: "Media & Communications Intern",
    cs: "Žurnalistika, obsah, sítě a mediální prezentace.",
    en: "Journalism, content, social media and public presentation.",
  },
  {
    id: "legal",
    name: "Legal Affairs Intern",
    cs: "Právo, rešerše a digitální regulace.",
    en: "Law, legal research and digital regulation.",
  },
  {
    id: "ir",
    name: "International Relations Intern",
    cs: "Diplomacie, evropská studia a mezinárodní spolupráce.",
    en: "Diplomacy, European studies and international cooperation.",
  },
  {
    id: "design",
    name: "Graphic Design & Multimedia Intern",
    cs: "Vizuální identita, grafika, foto a video.",
    en: "Visual identity, graphic design, photo and video.",
  },
  {
    id: "pm",
    name: "Project Management & Administration Intern",
    cs: "Projekty, organizace, finance a koordinace.",
    en: "Projects, organisation, finance and coordination.",
  },
  {
    id: "education",
    name: "Education & Research Intern",
    cs: "Vzdělávání, výzkum a příprava workshopů.",
    en: "Education, research and preparing workshops.",
  },
];

const ROLE_IDS = new Set(INTERNSHIP_ROLES.map((role) => role.id));
const LEVELS = new Set(["secondary", "university"]);

export function internshipRole(id) {
  return INTERNSHIP_ROLES.find((role) => role.id === id) ?? null;
}

function clean(value, max = 200) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function cleanBlock(value, max = 2000) {
  return String(value ?? "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, max);
}

function cvBytes(data) {
  if (!data || /[^A-Za-z0-9+/=]/.test(data) || data.length % 4 === 1) return -1;
  const padding = data.endsWith("==") ? 2 : data.endsWith("=") ? 1 : 0;
  return Math.floor((data.length * 3) / 4) - padding;
}

export function normalizeInternshipApplication(body = {}) {
  const cv = body.cv && typeof body.cv === "object" ? body.cv : {};
  let data = String(cv.data ?? "");
  if (data.startsWith("data:")) {
    const comma = data.indexOf(",");
    data = comma >= 0 ? data.slice(comma + 1) : "";
  }
  data = data.replace(/\s/g, "");

  return {
    firstName: clean(body.firstName, 80),
    lastName: clean(body.lastName, 80),
    email: clean(body.email, 160),
    phone: clean(body.phone, 40),
    school: clean(body.school, 160),
    field: clean(body.field, 160),
    year: clean(body.year, 40),
    level: clean(body.level, 20),
    role: clean(body.role, 40),
    motivation: cleanBlock(body.motivation, 2000),
    consent: body.consent === true || body.consent === "true" || body.consent === "on",
    cv: {
      name: clean(cv.name, 180),
      type: clean(cv.type, 160).toLowerCase(),
      data,
    },
  };
}

export function validateInternshipApplication(application) {
  const fields = [];

  if (application.firstName.length < 2) fields.push("firstName");
  if (application.lastName.length < 2) fields.push("lastName");
  if (!EMAIL_RE.test(application.email)) fields.push("email");

  const digits = application.phone.replace(/\D/g, "");
  if (digits.length < 9 || digits.length > 15) fields.push("phone");

  if (application.school.length < 2) fields.push("school");
  if (application.field.length < 2) fields.push("field");
  if (application.year.length < 1) fields.push("year");
  if (!LEVELS.has(application.level)) fields.push("level");
  if (!ROLE_IDS.has(application.role)) fields.push("role");
  if (application.motivation.length < MIN_MOTIVATION) fields.push("motivation");
  if (!application.consent) fields.push("consent");

  const bytes = cvBytes(application.cv.data);
  const typeOk = CV_MIMES.has(application.cv.type);
  if (!CV_EXT.test(application.cv.name) || !typeOk || bytes < 32 || bytes > MAX_CV_BYTES) {
    fields.push("cv");
  }

  return { ok: fields.length === 0, fields };
}
