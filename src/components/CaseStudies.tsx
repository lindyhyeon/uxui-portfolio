import { useEffect, useRef } from "react";
import { projects, projectsKo, type Project } from "../content/projects";
import { asset, ui } from "../content/site";
import { useLang } from "../i18n";
import { ImageCrop } from "./case/ImageCrop";
import "./CaseStudies.css";

export function CaseStudies() {
  const { lang } = useLang();
  const t = ui[lang];
  // Korean: same projects, with translated text and alt.
  const list =
    lang === "ko"
      ? projects.map((p) => {
          const ko = projectsKo[p.slug];
          return ko
            ? {
                ...p,
                category: ko.category,
                title: ko.title,
                description: ko.description,
                image: { ...p.image, alt: ko.alt, src: ko.src ?? p.image.src },
                video: ko.video ?? p.video,
                closeups: p.closeups && {
                  ...p.closeups,
                  alt: ko.closeupsAlt ?? p.closeups.alt,
                },
              }
            : p;
        })
      : projects;

  return (
    <section
      id="work"
      className="case-studies edge"
      aria-labelledby="work-title"
    >
      <h2 id="work-title" className="section-title case-studies__title">
        {t.workTitle}
      </h2>
      <ul className="case-studies__grid">
        {list.map((project) => (
          <li key={project.slug}>
            <ProjectTile project={project} viewLabel={t.viewCase} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * One project row: the square mockup tile on the left, and beside it
 * (vertically centred) the category badge, the title and a "View case study" cue.
 * Hover or focus zooms the mockup slightly and nudges the arrow.
 */
function ProjectTile({
  project,
  viewLabel,
}: {
  project: Project;
  viewLabel: string;
}) {
  const { href, image, closeups, video } = project;
  const titleId = `project-${project.slug}`;

  const content = (
    <>
      <div className="tile__frame">
        <div
          className={`tile__media${closeups ? " tile__media--closeups" : ""}`}
          style={
            project.backdrop ? { background: project.backdrop } : undefined
          }
        >
          {video ? (
            <TileVideo video={video} label={image.alt} />
          ) : (
            image.src && (
              <img
                className="tile__img"
                src={asset(image.src)}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                style={{ objectFit: image.fit ?? "contain" }}
              />
            )
          )}
          {closeups && image.src && (
            <ul className="tile__closeups" aria-label={closeups.alt}>
              {closeups.rects.map((r) => (
                <li key={`${r.x}-${r.y}`}>
                  <ImageCrop
                    src={image.src!}
                    base={closeups.base}
                    rect={r}
                    alt=""
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="tile__caption">
        <p className="tile__category">{project.category}</p>
        {project.name && <p className="tile__name">{project.name}</p>}
        <h3 id={titleId} className="tile__title">
          {project.title}
        </h3>
        <p className="tile__desc">{project.description}</p>
        {href && (
          <span className="tile__cta" aria-hidden="true">
            {viewLabel}
            <span className="tile__arrow">→</span>
          </span>
        )}
      </div>
    </>
  );

  // Becomes a link once `href` is set in content/projects.ts.
  return href ? (
    <a className="tile" href={asset(href)} aria-labelledby={titleId}>
      {content}
    </a>
  ) : (
    <article className="tile" tabIndex={0} aria-labelledby={titleId}>
      {content}
    </article>
  );
}

/**
 * Silent phone recording on a tile: loops while on screen.
 * With "reduce motion" on it stays on its poster frame.
 */
function TileVideo({
  video,
  label,
}: {
  video: NonNullable<Project["video"]>;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      className="tile__video"
      src={asset(video.src)}
      poster={asset(video.poster)}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
    />
  );
}
