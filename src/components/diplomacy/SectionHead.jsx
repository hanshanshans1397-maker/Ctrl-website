import { LangText } from "./LangText";

export function SectionHead({ label, title, titleEm, className = "" }) {
  return (
    <div className={`section-head rev ${className}`.trim()}>
      <span className="section-label">
        <LangText cs={label.cs} en={label.en} />
      </span>
      <h2 className="section-title text-balance">
        <span className="cs">
          {title.cs}
          {titleEm ? (
            <>
              {" "}
              <em>{titleEm.cs}</em>
            </>
          ) : null}
        </span>
        <span className="en">
          {title.en}
          {titleEm ? (
            <>
              {" "}
              <em>{titleEm.en}</em>
            </>
          ) : null}
        </span>
      </h2>
    </div>
  );
}
