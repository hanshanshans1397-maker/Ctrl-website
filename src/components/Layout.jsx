import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Cursor } from './Cursor';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { PageTransition } from './PageTransition';
import { HeroSignals } from './ui/HeroSignals';
import { useLang } from '../context/LangContext';
import {
  useFormI18n,
  useNavSolid,
  useScrollReveal,
  useScrollToTop,
  useTickerClone,
} from '../hooks/usePageEffects';
import { useCardSpotlight, useCardTilt, useScrollProgress } from '../hooks/useInteractiveMotion';
import { useLenis } from '../hooks/useLenis';
import { usePauseOffscreenAnimations } from '../hooks/usePauseOffscreenAnimations';
import { usePremiumAnimations } from '../hooks/usePremiumAnimations';
import { prefersReducedMotion, shouldUseLiteMotion, shouldUseScrollMotion, applyMotionBodyClass, onReducedMotionChange } from '../utils/motion';
import { hasDarkHero } from '../utils/routes';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function useHeroParallax(pathname) {
  useEffect(() => {
    if (prefersReducedMotion() || !shouldUseScrollMotion()) return undefined;

    const img = document.querySelector('#hero > img');
    if (!img || window.innerWidth < 641) return undefined;

    const st = ScrollTrigger.create({
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        gsap.set(img, { yPercent: self.progress * 22 });
      },
    });

    return () => st.kill();
  }, [pathname]);
}

function useMagneticButtons(pathname) {
  useEffect(() => {
    if (prefersReducedMotion() || shouldUseLiteMotion()) return undefined;

    const buttons = document.querySelectorAll('.btn-p, .btn-primary');
    const cleanups = [];

    buttons.forEach((btn) => {
      const onMove = (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.28;
        const y = (e.clientY - r.top - r.height / 2) * 0.28;
        gsap.to(btn, { x, y, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
      };
      const onLeave = () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: 'power3.out', overwrite: 'auto' });
      };
      btn.addEventListener('mousemove', onMove);
      btn.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        btn.removeEventListener('mousemove', onMove);
        btn.removeEventListener('mouseleave', onLeave);
      });
    });

    return () => cleanups.forEach((c) => c());
  }, [pathname]);
}

export function Layout() {
  const navRef = useRef(null);
  const { pathname } = useLocation();
  const { isEn } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkNav, setDarkNav] = useState(() => hasDarkHero(pathname));
  const hasDarkHeroRoute = hasDarkHero(pathname);
  const isNavSolid = useNavSolid(navRef);

  useLayoutEffect(() => {
    applyMotionBodyClass();
  }, []);

  useEffect(() => {
    return onReducedMotionChange(() => applyMotionBodyClass());
  }, []);

  useLenis();
  useScrollToTop();
  useScrollReveal([pathname]);
  usePremiumAnimations(pathname);
  usePauseOffscreenAnimations(pathname);
  useTickerClone();
  useFormI18n(isEn);
  useHeroParallax(pathname);
  useMagneticButtons(pathname);
  useCardTilt(pathname);
  useCardSpotlight(pathname);
  useScrollProgress(pathname);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav || prefersReducedMotion() || shouldUseLiteMotion()) {
      navRef.current?.classList.add('is-ready');
      return undefined;
    }

    gsap.fromTo(
      nav,
      { opacity: 0 },
      { opacity: 1, duration: 0.55, ease: 'power3.out' },
    );
    nav.classList.add('is-ready');
    return undefined;
  }, []);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark-hero', hasDarkHeroRoute);

    if (!hasDarkHeroRoute) {
      setDarkNav(false);
      return;
    }

    const hero = document.getElementById('hero');
    setDarkNav(!hero || window.scrollY <= hero.offsetHeight - 80);
  }, [hasDarkHeroRoute, pathname]);

  useEffect(() => {
    if (!hasDarkHeroRoute) {
      return undefined;
    }

    const hero = document.getElementById('hero');
    if (!hero) return undefined;

    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        setDarkNav(window.scrollY <= hero.offsetHeight - 80);
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [hasDarkHeroRoute, pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div id="scrollProgress" aria-hidden="true" />
      <Cursor />
      <Navbar
        navRef={navRef}
        menuOpen={menuOpen}
        darkNav={darkNav && !isNavSolid}
        isSolid={isNavSolid}
        onToggleMenu={() => setMenuOpen((v) => !v)}
        onCloseMenu={closeMenu}
      />
      <PageTransition>
        <Outlet />
      </PageTransition>
      <HeroSignals pathname={pathname} />
      <Footer />
    </>
  );
}
