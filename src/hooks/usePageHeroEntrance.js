import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { EASE_PREMIUM, shouldUseLiteMotion } from '../utils/motion';
import { addTitleEntrance } from '../utils/titleEntrance';

function showPageHeroImmediately() {
  ['heroMeta', 'heroTitle', 'heroBottom'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.opacity = '1';
    el.style.translate = 'none';
    el.style.transform = 'none';
  });

  document.querySelectorAll('.split-text').forEach((el) => {
    el.classList.add('in');
    el.querySelectorAll('.word span').forEach((span) => {
      span.style.transform = 'none';
      span.style.opacity = '1';
    });
  });

  const mobileHead = document.querySelector('.hero-mobile-head');
  if (mobileHead) {
    mobileHead.style.opacity = '1';
    mobileHead.style.transform = 'none';
  }
}

export function usePageHeroEntrance({ splitText = false } = {}) {
  useLayoutEffect(() => {
    showPageHeroImmediately();
    if (shouldUseLiteMotion()) return undefined;

    const meta = document.getElementById('heroMeta');
    const title = document.getElementById('heroTitle');
    const bottom = document.getElementById('heroBottom');
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: EASE_PREMIUM } });
      if (meta) tl.from(meta, { opacity: 0, x: -16, duration: 0.55 }, 0.1);
      if (splitText) {
        // Summit includes a year rendered as an image, not a text node.
        tl.from('.split-text .word > span', {
          yPercent: 100, rotation: 4, opacity: 0, duration: 0.8, stagger: 0.12,
        }, 0.22);
      } else if (title) {
        addTitleEntrance(tl, title, 0.22, { hero: true });
      }
      if (bottom) tl.from(bottom, { opacity: 0, y: 20, duration: 0.7 }, 0.4);
    });
    return () => motion.revert();
  }, [splitText]);
}
