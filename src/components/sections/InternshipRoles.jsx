import { INTERNSHIP_ROLES } from "../../../shared/internshipApply.js";
import { getLenis } from "../../hooks/useLenis";

function openApplication(roleId) {
  window.dispatchEvent(new CustomEvent("ctrl-internship-role", { detail: roleId }));
  const target = document.getElementById("registrace");
  if (!target) return;
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target, { offset: -108 });
    return;
  }
  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function InternshipRoles() {
  return (
    <div className="article-roles">
      {INTERNSHIP_ROLES.map((role, index) => {
        const number = String(index + 1).padStart(2, "0");
        return (
          <button
            key={role.id}
            type="button"
            className="article-roles__card"
            onClick={() => openApplication(role.id)}
          >
            <span className="article-roles__index" aria-hidden="true">
              {number}
            </span>
            <span className="article-roles__copy">
              <span className="article-roles__name">{role.name}</span>
              <span className="article-roles__focus">
                <span className="cs">{role.cs}</span>
                <span className="en">{role.en}</span>
              </span>
            </span>
            <span className="article-roles__apply">
              <span className="cs">Přihlásit se</span>
              <span className="en">Apply</span>
              <span aria-hidden="true"> →</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
