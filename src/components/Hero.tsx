import { asset, hero as heroEn, heroKo, site, ui } from "../content/site";
import { usePick } from "../i18n";
import "./Hero.css";

export function Hero() {
  const hero = usePick({ en: heroEn, ko: heroKo });
  const t = usePick(ui);
  const { profileImage } = hero;

  return (
    <section className="hero edge" aria-labelledby="hero-title">
      {profileImage.src ? (
        <img
          className="hero__avatar"
          src={asset(profileImage.src)}
          alt={profileImage.alt}
          width={168}
          height={168}
        />
      ) : (
        // Neutral placeholder until a profile photo is added in content/site.ts
        <div className="hero__avatar hero__avatar--placeholder" role="img" aria-label={t.profilePlaceholder}>
          <span aria-hidden="true">{site.name.charAt(0)}</span>
        </div>
      )}

      <h1 id="hero-title" className="hero__title">
        {hero.title}
      </h1>
      <p className="hero__intro">
        {hero.intro.map((line, i) => (
          <span key={line} className="hero__line">
            {i > 0 && " "}
            {line}
          </span>
        ))}
      </p>
    </section>
  );
}
