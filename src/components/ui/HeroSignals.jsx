import { useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { shouldUseLiteMotion } from '../../utils/motion';
import './hero-signals.css';

// Each track turns at two intersections of the hero's 80px grid.
const TRACKS = [
  { left: '72%', top: '34%', delay: '0s' },
  { left: '21%', top: '25%', delay: '-4s' },
  { left: '86%', top: '65%', delay: '-2s' },
];

export function HeroSignals({ pathname }) {
  const [hero, setHero] = useState(null);
  useLayoutEffect(() => {
    setHero(shouldUseLiteMotion() ? null : document.getElementById('hero'));
  }, [pathname]);

  if (!hero) return null;
  return createPortal(
    <div aria-hidden="true" className="hero-signals pointer-events-none absolute inset-0 z-[1] overflow-hidden text-accent">
      {TRACKS.map(({ left, top, delay }) => (
        <svg
          key={left}
          className="absolute overflow-visible"
          style={{ '--x': left, '--y': top, '--delay': delay }}
          width="320"
          height="160"
          viewBox="-160 -80 320 160"
          stroke="currentColor"
          fill="none"
        >
          <path className="signal-trace" d="M-160 0H0V-80H160" />
          <path className="signal-node" d="M-5 0H5M0 -5V5" />
          <circle className="signal-ring" r="12" />
        </svg>
      ))}
    </div>,
    hero,
  );
}
