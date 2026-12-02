import { useEffect, useRef } from "react";
import { contact as contactEn, contactKo, site, ui } from "../content/site";
import { useLang } from "../i18n";
import "./Footer.css";

const year = new Date().getFullYear();

/**
 * Full-height dark footer that rises from behind the page:
 * while it scrolls into view, its content moves up more slowly
 * than the page (about 45% of the scroll speed).
 */
function useFooterReveal() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (motion.matches) {
        el.style.removeProperty("--reveal");
        return;
      }
      const top = el.getBoundingClientRect().top;
      const vh = window.innerHeight;
      const visible = Math.min(Math.max(top, 0), vh); // distance still to scroll
      el.style.setProperty("--reveal", `${Math.round(visible * -0.55)}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return ref;
}

export function Footer() {
  const ref = useFooterReveal();
  const { lang } = useLang();
  const t = ui[lang];
  const contact = lang === "ko" ? contactKo : contactEn;
  const email = contact.email.trim();
  const linkedin = contact.linkedin.trim();

  return (
    <footer
      ref={ref}
      id="contact"
      className="site-footer"
      aria-labelledby="contact-title"
    >
      <div className="site-footer__inner edge">
        <div className="site-footer__cta">
          <h2 id="contact-title" className="site-footer__heading">
            {contact.heading}
          </h2>
          <p className="site-footer__heading">
            {email ? (
              <a className="site-footer__mail" href={`mailto:${email}`}>
                {contact.linkText}
              </a>
            ) : (
              contact.linkText
            )}
          </p>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {year} {site.name}
          </p>
          {(email || linkedin) && (
            <ul className="site-footer__links">
              {email && (
                <li>
                  <a className="footer-button" href={`mailto:${email}`}>
                    {t.email}
                  </a>
                </li>
              )}
              {linkedin && (
                <li>
                  <a
                    className="footer-button"
                    href={linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.linkedin}
                    <span className="visually-hidden">{t.newTab}</span>
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
