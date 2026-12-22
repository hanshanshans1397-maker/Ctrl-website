// Normalised paths let the line, its leading point and the glow share one
// position at any viewport width, without measuring an SVG on each frame.
function Trace({ d, delay = 0, duration = 0.68 }) {
  return (
    <g data-trace="" data-delay={delay} data-duration={duration} fill="none" stroke="currentColor">
      <path d={d} strokeOpacity=".16" />
      <path data-ink="" d={d} pathLength="1" strokeDasharray="1" strokeDashoffset="1" strokeWidth="1.5" />
      <g data-tip="" strokeLinecap="round" strokeDasharray="0.001 1.1">
        <path d={d} pathLength="1" strokeWidth="22" strokeOpacity=".12" />
        <path d={d} pathLength="1" strokeWidth="7" />
      </g>
    </g>
  );
}

function Drawing({ children }) {
  return (
    <svg className="w-[min(92vw,960px)] text-accent" viewBox="0 0 960 160">
      {children}
    </svg>
  );
}

export function Pulse() {
  return (
    <Drawing>
      <path d="M30 80H930" fill="none" stroke="currentColor" strokeDasharray="1 8" strokeOpacity=".4" />
      <Trace d="M30 80H278Q293 80 303 65T328 80T351 80H395L415 100L448 18L481 142L512 56L528 80H570Q584 80 598 61T628 80T661 80H930" />
    </Drawing>
  );
}

export function Junction() {
  return (
    <Drawing>
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(480 80) scale(${side} 1)`}>
          {[-2, -1, 0, 1, 2].map((row) => (
            <Trace
              key={row}
              d={`M428 ${row * 30} C185 ${row * 30} 194 0 44 0`}
              delay={Math.abs(row) * 0.045}
              duration={0.31}
            />
          ))}
        </g>
      ))}
      <circle data-echo="" cx="480" cy="80" r="37" stroke="currentColor" fill="none" />
      <path data-plus="" d="M460 80h40M480 60v40" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
    </Drawing>
  );
}

const STOPS = [52, 268, 568, 708, 908];

export function Routes() {
  return (
    <Drawing>
      <path d="M20 122H940" stroke="currentColor" strokeOpacity=".25" strokeDasharray="3 6" />
      {STOPS.slice(1).map((x, i) => {
        const start = STOPS[i];
        return (
          <Trace
            key={x}
            d={`M${start} 122 Q${(start + x) / 2} ${122 - (x - start) * 0.64} ${x} 122`}
            delay={i * 0.15}
            duration={0.15}
          />
        );
      })}
      {STOPS.map((x) => (
        <g key={x} data-stop="">
          <circle className="flythrough__halo" cx={x} cy="122" r="11" />
          <circle className="flythrough__dot" cx={x} cy="122" r="4" />
        </g>
      ))}
    </Drawing>
  );
}

const STRIPS = 12;

export function Imprint() {
  return (
    <div className="flex aspect-[833/340] w-[min(26vw,240px)]">
      {Array.from({ length: STRIPS }, (_, i) => (
        <span
          key={i}
          data-strip=""
          className="flex-1 bg-[url('/ctrl-logo-mark.png')] bg-no-repeat"
          style={{
            backgroundSize: `${STRIPS * 100}% 100%`,
            backgroundPosition: `${(100 * i) / (STRIPS - 1)}% center`,
          }}
        />
      ))}
    </div>
  );
}
