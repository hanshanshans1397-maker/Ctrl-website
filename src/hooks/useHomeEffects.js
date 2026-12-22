import { useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EASE_PREMIUM, prefersReducedMotion, shouldUseLiteMotion, shouldUseScrollMotion } from '../utils/motion';
import { addScrambleTween } from '../utils/scramble';
import { addTitleEntrance } from '../utils/titleEntrance';

gsap.registerPlugin(ScrollTrigger);

function splitQuoteWords(quote) {
  if (quote.dataset.split) return;
  quote.dataset.split = '1';
  quote.querySelectorAll(':scope > span').forEach((langSpan) => {
    const words = langSpan.textContent.trim().split(/\s+/);
    langSpan.innerHTML = words.map((w) => `<span class="q-word">${w}</span>`).join(' ');
  });
}

function showHeroImmediately() {
  document
    .querySelectorAll(
      '.hero-title .word > span, .hero-meta, .hero-sub, .hero-ctas',
    )
    .forEach((el) => {
      // Tailwind v4 uses the `translate` property (not only `transform`).
      // Clearing transform alone reverts to translate-y-[110%] and clips
      // "Europe" inside overflow:hidden — leaving only blue logo fragments.
      el.style.translate = 'none';
      el.style.transform = 'none';
      el.style.opacity = '1';
    });
}

export function useHomeEffects() {
  useLayoutEffect(() => {
    showHeroImmediately();
    if (shouldUseLiteMotion()) {
      return undefined;
    }

    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: EASE_PREMIUM } });
      const word = document.querySelector('.hero-title .word:not(.word--logo) > span');
      const meta = document.querySelector('.hero-meta span');
      tl.from('.hero-meta', { opacity: 0, x: -12, duration: 0.48 }, 0.08);
      if (meta) addScrambleTween(tl, meta, 0.12, { duration: 0.75 });
      tl.from('.hero-title .word--logo > span', {
        y: '0.24em', scale: 0.86, rotation: -4, opacity: 0,
        transformOrigin: 'left bottom', duration: 0.82, ease: 'back.out(1.6)',
      }, 0.15);
      if (word) addTitleEntrance(tl, word, 0.26, { hero: true });
      tl.from('.hero-sub', { y: 18, opacity: 0, duration: 0.65 }, 0.4);
      tl.from('.hero-ctas > a', {
        opacity: 0, y: 14, duration: 0.55,
        stagger: (i) => Math.floor(i / 2) * 0.09,
        clearProps: 'transform',
      }, 0.5);

      const failSafe = window.setTimeout(() => tl.progress(1), 2200);
      return () => window.clearTimeout(failSafe);
    });
    return () => motion.revert();
  }, []);

  // Scroll-driven motion (desktop / capable devices only): hero depth,
  // word-by-word quote reveal, photo parallax, velocity-reactive ticker.
  useEffect(() => {
    if (prefersReducedMotion() || !shouldUseScrollMotion()) return undefined;

    const cleanups = [];

    const ctx = gsap.context(() => {
      // 1) Hero content drifts down slightly and dims as it scrolls away,
      //    creating depth against the sections sliding over it.
      const heroBody = document.querySelector('#hero .hero-mobile-body');
      if (heroBody) {
        gsap.to(heroBody, {
          yPercent: 16,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
        });
      }

      // 2) Founder quote: words brighten one by one as the reader scrolls.
      const quote = document.querySelector('#why blockquote[data-scrub-words]');
      if (quote) {
        splitQuoteWords(quote);
        const words = quote.querySelectorAll('.q-word');
        if (words.length) {
          gsap.fromTo(
            words,
            { opacity: 0.15 },
            {
              opacity: 1,
              duration: 1,
              stagger: 0.12,
              ease: 'none',
              scrollTrigger: { trigger: '#why', start: 'top 78%', end: 'top 22%', scrub: 0.4 },
            },
          );
        }
      }

      // (photo-strip parallax now lives in usePremiumAnimations — sitewide)

      // 4) Join CTA heading rises character by character.
      const joinHeadings = document.querySelectorAll('#join h2');
      joinHeadings.forEach((h2) => {
        // Capture the heading exactly once, while React's markup is still
        // untouched. Re-reading a heading we already split loses the spaces
        // between the character spans, and a second pass then re-emitted the
        // whole run of them at the front ("Wan tt ob epar to fit?").
        const alreadySplit = Boolean(h2.querySelector('.join-char'));
        if (!h2.dataset.text && !alreadySplit) {
          h2.dataset.text = h2.textContent.trim();
        }
        const source = h2.dataset.text;
        if (!source) return;

        // Spaces get their own span, so textContent round-trips exactly and
        // this comparison is a reliable self-heal if the DOM ever drifts.
        if (!alreadySplit || h2.textContent !== source) {
          h2.setAttribute('aria-label', source);
          // Keep each word (including trailing "?") as one unbreakable unit so
          // punctuation cannot wrap onto its own line after the char split.
          h2.innerHTML = source
            .split(/(\s+)/)
            .map((token) => {
              if (!token) return '';
              if (/^\s+$/.test(token)) {
                return '<span class="join-char join-char--space" aria-hidden="true"> </span>';
              }
              const chars = [...token]
                .map(
                  (c) =>
                    `<span class="join-char" aria-hidden="true">${c}</span>`,
                )
                .join('');
              return `<span class="join-word">${chars}</span>`;
            })
            .join('');
        }
        h2.classList.add('anim-gsap');
      });
      const joinChars = document.querySelectorAll('#join h2 .join-char');
      if (joinChars.length) {
        gsap.set(joinHeadings, { opacity: 1, y: 0 });
        gsap.fromTo(
          joinChars,
          { yPercent: 115, rotate: 6, opacity: 0 },
          {
            yPercent: 0,
            rotate: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.024,
            ease: EASE_PREMIUM,
            scrollTrigger: { trigger: '#join', start: 'top 74%', once: true },
          },
        );
      }

      // 5) Spotlight follows the cursor over the "what" cards.
      document.querySelectorAll('.what-card').forEach((card) => {
        const onMove = (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - r.left}px`);
          card.style.setProperty('--my', `${e.clientY - r.top}px`);
        };
        card.addEventListener('pointermove', onMove);
        cleanups.push(() => card.removeEventListener('pointermove', onMove));
      });

      // 8) Ticker speeds up with scroll velocity, then settles back.
      const tickerWrap = document.getElementById('tickerWrap');
      if (tickerWrap) {
        tickerWrap.style.animation = 'none';
        const marquee = gsap.to(tickerWrap, { xPercent: -50, duration: 32, ease: 'none', repeat: -1 });

        let targetSpeed = 1;
        ScrollTrigger.create({
          onUpdate: (self) => {
            const boost = Math.min(Math.abs(self.getVelocity()) / 800, 3);
            targetSpeed = Math.max(targetSpeed, 1 + boost);
          },
        });

        // Pause the marquee entirely while the ticker is off-screen.
        ScrollTrigger.create({
          trigger: tickerWrap.parentElement || tickerWrap,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => (self.isActive ? marquee.play() : marquee.pause()),
        });

        const easeSpeed = () => {
          targetSpeed += (1 - targetSpeed) * 0.05;
          marquee.timeScale(targetSpeed);
        };
        gsap.ticker.add(easeSpeed);
        cleanups.push(() => {
          gsap.ticker.remove(easeSpeed);
          tickerWrap.style.animation = '';
        });
      }
    });

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);
}
