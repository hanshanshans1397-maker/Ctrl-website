import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../utils/motion";

/**
 * 3D iPhone chassis shared with the homepage fake-news quiz (styles live in
 * index.css under `.fake-news-phone*`). Children render inside the screen.
 */
export function PhoneFrame({ children, className = "" }) {
  const rootRef = useRef(null);
  const phoneRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const phone = phoneRef.current;
    if (!root || !phone || prefersReducedMotion()) return undefined;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return undefined;
    }

    const onMove = (event) => {
      const r = root.getBoundingClientRect();
      const px = (event.clientX - r.left) / r.width - 0.5;
      const py = (event.clientY - r.top) / r.height - 0.5;
      phone.style.setProperty("--ty", `${(px * 14).toFixed(2)}deg`);
      phone.style.setProperty("--tx", `${(py * -9).toFixed(2)}deg`);
    };
    const onEnter = () => phone.classList.add("is-tracking");
    const onLeave = () => {
      phone.classList.remove("is-tracking");
      phone.style.setProperty("--ty", "0deg");
      phone.style.setProperty("--tx", "0deg");
    };

    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={`fake-news-quiz relative mx-auto w-full max-w-none lg:mx-0 lg:max-w-[360px] ${className}`}
    >
      <div className="fake-news-phone" ref={phoneRef}>
        <div className="fake-news-phone__shell" aria-hidden="true">
          <span className="fake-news-phone__back">
            <span className="fake-news-phone__cam">
              <span className="fake-news-phone__lens" />
              <span className="fake-news-phone__lens" />
              <span className="fake-news-phone__flash" />
            </span>
          </span>
          <span className="fake-news-phone__btn fake-news-phone__btn--action" />
          <span className="fake-news-phone__btn fake-news-phone__btn--vol-up" />
          <span className="fake-news-phone__btn fake-news-phone__btn--vol-down" />
          <span className="fake-news-phone__btn fake-news-phone__btn--power" />
          <span className="fake-news-phone__btn fake-news-phone__btn--camera" />
        </div>

        <div className="fake-news-phone__glass">
          <div className="fake-news-phone__bezel">
            <div className="fake-news-phone__shine" aria-hidden="true" />
            <div className="fake-news-phone__screen is-open">
              <div className="fake-news-phone__island" aria-hidden="true" />
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
