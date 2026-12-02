import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import type { CaseImage } from "../../content/joi";

/*
 * Shared building blocks for case study pages (JOI, LINEMATE).
 * Styles live in src/pages/CaseStudy.css.
 */

/** Eyebrow + headline on the left rail, prose on the right (desktop); stacked on mobile. */
export function SectionHead({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <header className="cs-head">
      <p className="cs-eyebrow" id={`${id}-label`}>
        {eyebrow}
      </p>
      <div className="cs-head__main">
        <h2 className="cs-h2" id={`${id}-title`}>
          {title}
        </h2>
        {children && <div className="cs-prose">{children}</div>}
      </div>
    </header>
  );
}

export function Section({ id, className = "", children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`cs-section ${className}`} aria-labelledby={`${id}-title`}>
      {children}
    </section>
  );
}

export function Paragraphs({ items }: { items: string[] }) {
  return (
    <>
      {items.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </>
  );
}

/** Ordered steps with arrows; wraps on wide screens, stacks on phones. */
export function Flow({ steps, label, tone = "neutral" }: { steps: string[]; label: string; tone?: "neutral" | "accent" }) {
  return (
    <ol className={`cs-flow cs-flow--${tone}`} aria-label={label}>
      {steps.map((step) => (
        <li key={step} className="cs-flow__step">
          <span className="cs-flow__label">{step}</span>
        </li>
      ))}
    </ol>
  );
}

/**
 * Side-by-side images get column widths proportional to their aspect ratios,
 * so both render at the same height (read by CSS from tablet width up).
 */
export function pairColumns(a: CaseImage, b: CaseImage) {
  return { "--pair-a": `${a.ratio.toFixed(3)}fr`, "--pair-b": `${b.ratio.toFixed(3)}fr` } as CSSProperties;
}

/** Same idea for a row of three or more images. */
export function columnsFor(images: CaseImage[]) {
  return { "--cols": images.map((im) => `minmax(0, ${im.ratio.toFixed(3)}fr)`).join(" ") } as CSSProperties;
}

/* ——— Section navigation with the current section highlighted ——— */

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[visible.length - 1].target.id);
      },
      // A section counts as current while it crosses the upper-middle of the screen.
      { rootMargin: "-35% 0px -60% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

export type NavItem = { label: string; href: string; sections: string[] };

/** Anchor links to each chapter; the chapter on screen is marked as current. */
export function SectionNav({ items, label }: { items: NavItem[]; label: string }) {
  const [ids] = useState(() => items.flatMap((item) => item.sections));
  const active = useActiveSection(ids);

  return (
    <nav className="cs-nav" aria-label={label}>
      <ul className="cs-nav__list cs-wrap">
        {items.map((item) => (
          <li key={item.href}>
            <a className="cs-nav__link" href={item.href} aria-current={item.sections.includes(active) ? "location" : undefined}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
