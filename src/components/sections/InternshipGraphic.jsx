const CX = 380;
const CY = 214;
const RADIUS = 132;

const FIELDS = [
  { id: "01", cs: "IT", en: "IT" },
  { id: "02", cs: "Média", en: "Media" },
  { id: "03", cs: "Právo", en: "Law" },
  { id: "04", cs: "IR", en: "IR" },
  { id: "05", cs: "Design", en: "Design" },
  { id: "06", cs: "Projekty", en: "Projects" },
  { id: "07", cs: "Výuka", en: "Education" },
];

function place(index, radius) {
  const angle = ((-90 + index * (360 / FIELDS.length)) * Math.PI) / 180;
  return {
    x: CX + Math.cos(angle) * radius,
    y: CY + Math.sin(angle) * radius,
    cos: Math.cos(angle),
    sin: Math.sin(angle),
  };
}

const NODES = FIELDS.map((field, index) => {
  const point = place(index, RADIUS);
  const label = place(index, RADIUS + 34);
  const anchor = label.cos < -0.4 ? "end" : label.cos > 0.4 ? "start" : "middle";
  return { ...field, ...point, label, anchor };
});

export function InternshipGraphic() {
  return (
    <figure className="internship-graphic">
      <svg
        className="internship-graphic__svg"
        viewBox="0 0 760 440"
        fill="none"
        role="img"
        aria-labelledby="internship-graphic-title"
      >
        <title id="internship-graphic-title">
          Sedm oblastí odborné praxe kolem CTRL Europe
        </title>
        {NODES.map((node) => (
          <line
            key={`link-${node.id}`}
            className="internship-graphic__link"
            x1={CX}
            y1={CY}
            x2={node.x}
            y2={node.y}
          />
        ))}
        <circle className="internship-graphic__pulse" cx={CX} cy={CY} r="52" />
        <circle className="internship-graphic__pulse internship-graphic__pulse--2" cx={CX} cy={CY} r="52" />
        <circle className="internship-graphic__hub" cx={CX} cy={CY} r="36" />
        <text className="internship-graphic__mark" x={CX} y={CY + 5} textAnchor="middle">
          CTRL
        </text>
        {NODES.map((node, index) => {
          const d = `M ${CX} ${CY} L ${node.x} ${node.y}`;
          return (
            <circle
              key={`packet-${node.id}`}
              className="internship-graphic__packet"
              r="3.2"
              style={{
                offsetPath: `path("${d}")`,
                animationDelay: `${-index * 0.55}s`,
              }}
            />
          );
        })}
        {NODES.map((node, index) => (
          <g
            key={node.id}
            className={`internship-graphic__node internship-graphic__node--${index}`}
          >
            <circle cx={node.x} cy={node.y} r="16" />
            <text x={node.x} y={node.y + 4} textAnchor="middle">
              {node.id}
            </text>
            <text
              className="internship-graphic__label cs"
              x={node.label.x}
              y={node.label.y}
              textAnchor={node.anchor}
              dominantBaseline="middle"
            >
              {node.cs}
            </text>
            <text
              className="internship-graphic__label en"
              x={node.label.x}
              y={node.label.y}
              textAnchor={node.anchor}
              dominantBaseline="middle"
            >
              {node.en}
            </text>
          </g>
        ))}
      </svg>
      <ul className="internship-graphic__chips">
        {FIELDS.map((field) => (
          <li key={field.id}>
            <span className="internship-graphic__chip-index">{field.id}</span>
            <span className="cs">{field.cs}</span>
            <span className="en">{field.en}</span>
          </li>
        ))}
      </ul>
      <figcaption className="internship-graphic__caption">
        <span className="cs">Sedm oblastí, jeden program.</span>
        <span className="en">Seven fields, one programme.</span>
      </figcaption>
    </figure>
  );
}
