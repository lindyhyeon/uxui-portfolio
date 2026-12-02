import { useEffect, useId, useRef, useState } from "react";
import { homeHref, ROOT, site, ui } from "../content/site";
import { usePick } from "../i18n";
import { LanguageToggle } from "./LanguageToggle";
import { scrollToSection } from "../scroll";
import "./Header.css";

export function Header() {
  const t = usePick(ui);
  // Work and About live on the home page; Contact is the footer, present on every page.
  const navItems = [
    { label: t.nav.work, href: homeHref("#work") },
    { label: t.nav.about, href: homeHref("#about") },
    { label: t.nav.contact, href: "#contact" },
  ];
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Compact menu only: close on Escape or a click outside the header.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className="site-header edge"
      data-open={open || undefined}
    >
      <a
        className="site-header__logo"
        href={ROOT ? `${ROOT}index.html` : "#top"}
        onClick={() => setOpen(false)}
      >
        {site.logo}
      </a>

      <div className="site-header__right">
        <nav className="site-nav" aria-label={t.navLabel}>
          <button
            ref={buttonRef}
            type="button"
            className="site-nav__toggle"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t.close : t.menu}
          </button>
          <ul id={menuId} className="site-nav__list">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  className="site-nav__link"
                  href={item.href}
                  onClick={(e) => {
                    setOpen(false);
                    scrollToSection(e, item.href);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <LanguageToggle />
      </div>
    </header>
  );
}
