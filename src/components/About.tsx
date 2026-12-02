import { about as aboutEn, aboutKo, aboutPhotoAltsKo, aboutPhotos as photosEn, asset, ui, type Photo } from "../content/site";
import { useLang } from "../i18n";
import { Placeholder } from "./Placeholder";
import "./About.css";

export function About() {
  const { lang } = useLang();
  const t = ui[lang];
  const about = lang === "ko" ? aboutKo : aboutEn;
  const aboutPhotos = lang === "ko" ? photosEn.map((p, i) => ({ ...p, alt: aboutPhotoAltsKo[i] ?? p.alt })) : photosEn;

  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="about__intro edge">
        <h2 id="about-title" className="section-title">
          {t.aboutTitle}
        </h2>
        <div className="about__body">
          {about.paragraphs.map((text) => (
            <p key={text}>{withEmphasis(text)}</p>
          ))}
          <p className="about__personal">{about.personal}</p>
        </div>
      </div>

      <div className="photo-strip">
        <ul className="photo-strip__track" aria-label={t.photos}>
          {aboutPhotos.map((photo, i) => (
            <PhotoTile key={`a-${i}`} photo={photo} index={i} />
          ))}
          {/* Second copy makes the loop seamless; hidden from assistive tech. */}
          {aboutPhotos.map((photo, i) => (
            <PhotoTile key={`b-${i}`} photo={photo} index={i} duplicate />
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Turns **phrase** into <strong>phrase</strong>; everything else stays plain text. */
function withEmphasis(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part,
  );
}

function PhotoTile({ photo, index, duplicate = false }: { photo: Photo; index: number; duplicate?: boolean }) {
  return (
    <li
      className="photo-strip__item"
      style={{ aspectRatio: String(photo.ratio) }}
      aria-hidden={duplicate || undefined}
      data-duplicate={duplicate || undefined}
    >
      {photo.src ? (
        <img src={asset(photo.src)} alt={duplicate ? "" : photo.alt} loading="lazy" decoding="async" />
      ) : (
        <Placeholder className="photo-strip__placeholder" label={`Photo ${index + 1}`} alt={duplicate ? undefined : photo.alt} />
      )}
    </li>
  );
}
