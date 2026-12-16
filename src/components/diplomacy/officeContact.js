import { CONTACT_DIRECTORY } from "../../data/contacts";

/** First contact for institutions: Office of the President. */
export function officeContact() {
  return CONTACT_DIRECTORY.find((person) => person.id === "iris") ?? null;
}
