import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

/** Keep each translation on the same beat, including the initially hidden one. */
export function addTitleEntrance(timeline, title, at, { hero = false } = {}) {
  const translations = title.querySelectorAll(':scope > .cs, :scope > .en');
  const targets = translations.length ? translations : [title];

  targets.forEach((target) => {
    // Short names get a letter wave. Longer copy keeps the original word spacing,
    // emphasis and explicit line breaks, with a cap on the total stagger.
    const letters = hero && target.textContent.trim().length <= 14 && !target.querySelector('br');
    const split = SplitText.create(target, {
      type: letters ? 'words,chars' : 'words',
      tag: 'span',
      wordsClass: 'inline-block',
      charsClass: 'inline-block',
      reduceWhiteSpace: false,
    });
    const parts = letters ? split.chars : split.words;
    if (!parts.length) {
      split.revert();
      return;
    }

    timeline.fromTo(
      parts,
      {
        opacity: 0,
        yPercent: letters ? 85 : 42,
        rotation: letters ? 7 : 2,
        transformOrigin: '0% 100%',
      },
      {
        opacity: 1,
        yPercent: 0,
        rotation: 0,
        ease: letters ? 'back.out(1.35)' : 'power3.out',
        duration: hero ? 0.72 : 0.6,
        stagger: { amount: Math.min(0.32, (parts.length - 1) * (letters ? 0.045 : 0.065)) },
        // Return kerning, wrapping and accessibility to the original markup.
        onComplete: () => split.revert(),
      },
      at,
    );
  });
}
