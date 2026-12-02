import { Fragment, useEffect, useState, type ReactNode } from "react";
import type { CaseImage } from "../../content/joi";
import { CaseFigure } from "./CaseFigure";

/*
 * Building blocks for the long-form case study layout (JOI, Linemate Guest App).
 * Styles: src/pages/JoiProject.css (jp-* classes).
 */

/** Renders **bold** and `code` marks inside a line of copy. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") ? (
          <strong key={i}>{part.slice(2, -2)}</strong>
        ) : part.startsWith("`") ? (
          <code key={i} className="jp-code">
            {part.slice(1, -1)}
          </code>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export function Paras({ items }: { items: string[] }) {
  return (
    <>
      {items.map((t) => (
        <p key={t}>
          <Rich text={t} />
        </p>
      ))}
    </>
  );
}

/** One numbered section: label, headline, then content. */
export function Block({ id, label, title, children }: { id: string; label: string; title?: string; children: ReactNode }) {
  return (
    <section id={id} className="jp-section" aria-labelledby={`${id}-title`}>
      <p className="jp-label" id={title ? undefined : `${id}-title`}>
        {label}
      </p>
      {title && (
        <h2 className="jp-h2" id={`${id}-title`}>
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}

/** Highlights the contents entry of the section being read. */
export function useActive(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    const onScroll = () => {
      const line = window.innerHeight * 0.3;
      let current = ids[0];
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id;
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);
  return active;
}

/** Text that rises into place as it scrolls into view (skipped with reduced motion). */
const REVEAL =
  ".jp-hero > .jp-eyebrow, .jp-hero > .jp-h1, .jp-hero > .jp-meta, .jp-label, .jp-sublabel, .jp-h2, .jp-h3, .jp-prose > p, .jp-figtitle, .jp-figdesc, .jp-caption, .jp-quote, .jp-note, .jp-decision, .jp-process, .jp-shortcut, .jp-result, .jp-swap__copy, .jp-marks, .jp-login__caption, .aw-rv, .jp-matrix, .jp-insight__side";

export function useReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of els) {
      el.classList.add("rv");
      io.observe(el);
    }
    return () => io.disconnect();
  }, []);
}

/** A screenshot in the reading column (zoomable). */
export function Fig({ image, caption, className = "" }: { image: CaseImage; caption?: string; className?: string }) {
  return <CaseFigure image={image} caption={caption} className={`jp-fig ${className}`} zoomable={false} />;
}

