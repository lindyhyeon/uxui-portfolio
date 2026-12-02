import { useEffect, useRef, useState } from "react";
import type { CaseImage } from "../../content/joi";
import { asset } from "../../content/site";

/** `intro`: a card shown first, "clicked" by a pointer, before the detail screen appears. */
type Item = { type: string; device: string; text: string; image: CaseImage; intro?: CaseImage };

/** How long the card-and-click intro takes before the detail screen is in place (matches the CSS). */
const INTRO_MS = 2600;

/**
 * One large screen on the right, its type on the left; the pair changes every few seconds
 * while the block is on screen. The buttons under the text pick one and stop the rotation.
 * Styles: src/pages/JoiProject.css (jp-swap*).
 */
export function PanelSwap({ items, interval = 3800 }: { items: Item[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const [picked, setPicked] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // Only rotate while the block is visible, so it starts on the first item when reached.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || held || picked) return;
    const wait = interval + (items[index].intro ? INTRO_MS : 0);
    const t = window.setTimeout(() => setIndex((n) => (n + 1) % items.length), wait);
    return () => window.clearTimeout(t);
  }, [index, inView, held, picked, interval, items]);

  return (
    <div
      ref={root}
      className="jp-swap"
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="jp-swap__copy">
        <div className="jp-swap__texts">
          {items.map((it, i) => (
            <div key={it.type} className={`jp-swap__text${i === index ? " is-active" : ""}`} aria-hidden={i !== index}>
              <p className="jp-swap__type">{it.type}</p>
              <p className="jp-swap__device">{it.device}</p>
              <p className="jp-swap__desc">{it.text}</p>
            </div>
          ))}
        </div>
        <div className="jp-swap__dots">
          {items.map((it, i) => (
            <button
              key={it.type}
              type="button"
              className={i === index ? "is-active" : undefined}
              aria-pressed={i === index}
              aria-label={`${it.type} · ${it.device}`}
              onClick={() => {
                setIndex(i);
                setPicked(true);
              }}
            />
          ))}
        </div>
      </div>
      <div className="jp-swap__stage">
        {items.map((it, i) =>
          // The intro plays each time the block comes into view
          it.intro && i === index && inView ? (
            <div key={`intro-${it.type}`} className="jp-demo" aria-hidden="true">
              <img className="jp-demo__card" src={asset(it.intro.src!)} alt="" />
              <span className="jp-demo__cursor">
                <svg viewBox="0 0 24 24" width="26" height="26" focusable="false">
                  <path
                    d="M5 3.2v15.6l4.3-4.1 2.7 6.1 2.6-1.2-2.7-6h6L5 3.2Z"
                    fill="#ffffff"
                    stroke="#1e2430"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          ) : null,
        )}
        {items.map((it, i) => (
          <img
            key={it.type}
            className={`jp-swap__img${it.intro ? " jp-swap__img--after" : ""}${i === index && (inView || !it.intro) ? " is-active" : ""}`}
            src={asset(it.image.src!)}
            alt={i === index ? it.image.alt : ""}
            aria-hidden={i !== index}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
    </div>
  );
}
