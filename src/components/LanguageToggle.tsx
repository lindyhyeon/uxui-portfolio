import { ui } from "../content/site";
import { useLang, type Lang } from "../i18n";
import "./LanguageToggle.css";

/** EN / KR switch in the header. Each option is a toggle button; the current one is pressed. */
export function LanguageToggle() {
  const { lang, setLang } = useLang();
  const options: { value: Lang; short: string; name: string }[] = [
    { value: "en", short: "EN", name: "English" },
    { value: "ko", short: "KR", name: "한국어" },
  ];

  return (
    <div className="lang-toggle" role="group" aria-label={ui[lang].language}>
      {options.map((o, i) => (
        <span key={o.value} className="lang-toggle__item">
          {i > 0 && (
            <span className="lang-toggle__sep" aria-hidden="true">
              /
            </span>
          )}
          <button
            type="button"
            className="lang-toggle__button"
            lang={o.value}
            aria-pressed={lang === o.value}
            aria-label={o.name}
            onClick={() => setLang(o.value)}
          >
            {o.short}
          </button>
        </span>
      ))}
    </div>
  );
}
