import {
  gp,
  gpAnnouncementVideo,
  gpGuestNoticeVideo,
  gpImages,
  gpToc,
} from "../content/guestProject";
import { gpImageTextKo, gpKo } from "../content/guestProject.ko";
import type { CaseImage } from "../content/joi";
import { asset, homeHref } from "../content/site";
import { useLang } from "../i18n";
import { ZoomProvider } from "../components/case/CaseFigure";
import { CaseVideo } from "../components/case/CaseVideo";
import {
  Block,
  Fig,
  Paras,
  useActive,
  useReveal,
} from "../components/case/LongForm";
import "./JoiProject.css";

const tocIds = gpToc.map((t) => t.href.slice(1));

/**
 * Two screens compared side by side: a light and a dark panel, a tag at the top left,
 * each screen anchored to the top and cropped by the panel's lower edge, a caption below.
 */
function ScreenPair({
  items,
  zoom = false,
}: {
  items: { image: CaseImage; tag: string; caption: string }[];
  zoom?: boolean;
}) {
  return (
    <div className={`jp-logins${zoom ? " jp-logins--zoom" : ""}`}>
      {items.map((l, i) => (
        <figure
          key={l.tag}
          className={`jp-login jp-login--${i === 0 ? "light" : "dark"}`}
        >
          <div className="jp-login__panel">
            <span className="jp-login__tag">{l.tag}</span>
            <img
              className="jp-login__screen"
              src={asset(l.image.src!)}
              alt={l.image.alt}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption className="jp-login__caption">{l.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Linemate Guest App in the long-form layout shared with JOI. */
export function GuestProject() {
  const { lang } = useLang();
  const c = lang === "ko" ? gpKo : gp;
  const active = useActive(tocIds);
  useReveal();
  const { s1, s2, s3 } = c.solutions;
  const cm = c.communication;

  // Same files in both languages; Korean swaps in translated alt text.
  const img =
    lang === "ko"
      ? (Object.fromEntries(
          Object.entries(gpImages).map(([key, im]) => [
            key,
            { ...im, ...gpImageTextKo[key as keyof typeof gpImages] },
          ]),
        ) as typeof gpImages)
      : gpImages;
  // The comparison graphic has its own Korean and English versions.
  const stayInTouch = lang === "ko" ? img.stayInTouchKo : img.stayInTouchEn;
  const cancelCard = lang === "ko" ? img.cancelCardKo : img.cancelCard;
  const inquiry = lang === "ko" ? img.inquiryKo : img.inquiry;
  const hostSignup = lang === "ko" ? img.hostSignupKo : img.hostSignup;
  const guestSignup = lang === "ko" ? img.guestSignupKo : img.guestSignup;

  return (
    <ZoomProvider>
      <article className="jp jp--linemate" aria-labelledby="jp-title">
        {/* Hero: the two login screens side by side */}
        <header className="jp-hero jp-wrap">
          <a className="jp-back" href={homeHref("#work")}>
            <span aria-hidden="true">←</span>{" "}
            {lang === "ko" ? "프로젝트 목록으로" : "Back to work"}
          </a>
          <p className="jp-eyebrow">{c.hero.eyebrow}</p>
          <h1 id="jp-title" className="jp-h1">
            {c.hero.titleLead}{" "}
            <span className="jp-accent">{c.hero.titleAccent}</span>
          </h1>
          <dl className="jp-meta">
            {c.hero.meta.map((m) => (
              <div key={m.term}>
                <dt>{m.term}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
          <div className="jp-hero__phones">
            <img src={asset(img.loginKorean.src!)} alt={img.loginKorean.alt} />
            <img src={asset(img.loginGlobal.src!)} alt={img.loginGlobal.alt} />
          </div>
        </header>

        <div className="jp-body jp-wrap">
          <nav className="jp-toc" aria-label={c.tocLabel}>
            <p className="jp-toc__label">{c.tocLabel}</p>
            <ol>
              {gpToc.map((t, i) => (
                <li key={t.href}>
                  <a
                    href={t.href}
                    aria-current={
                      active === t.href.slice(1) ? "true" : undefined
                    }
                  >
                    <span className="jp-toc__num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="jp-main">
            {/* 01 Overview */}
            <Block id="overview" label={c.overview.label}>
              <div className="jp-prose jp-prose--lead">
                <Paras items={c.overview.body} />
              </div>
              <Fig
                image={img.output}
                className="jp-fig--bare jp-fig--output jp-fig--overview"
              />
            </Block>

            {/* 02 Problem */}
            <Block id="problem" label={c.problem.label} title={c.problem.title}>
              <div className="jp-prose">
                <Paras items={c.problem.body} />
              </div>
              <Fig image={stayInTouch} className="jp-fig--bare" />
            </Block>

            {/* 03 UX Strategy: stage → what I considered → design principle */}
            <Block
              id="strategy"
              label={c.strategy.label}
              title={c.strategy.title}
            >
              <div className="jp-prose">
                <Paras items={c.strategy.body} />
              </div>
              {/* One matrix: item · problem · research → decision */}
              <table className="jp-matrix jp-matrix--two">
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="visually-hidden">
                        {c.strategy.stageLabel}
                      </span>
                    </th>
                    <th scope="col">{c.strategy.questionLabel}</th>
                    <th scope="col" className="is-to">
                      {c.strategy.findingLabel}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {c.strategy.rows.map((r, i) => (
                    <tr key={r.stage}>
                      <th scope="row">
                        <span className="jp-matrix__num">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="jp-matrix__item">{r.stage}</span>
                      </th>
                      <td data-label={c.strategy.questionLabel}>
                        {r.question}
                      </td>
                      <td
                        data-label={c.strategy.findingLabel}
                        className="is-to"
                      >
                        {r.finding}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Block>

            {/* 04 Solutions */}
            <Block id="solutions" label={c.solutions.label}>
              <div className="jp-sub">
                <h3 className="jp-h3">{s1.title}</h3>
                <p className="jp-problem">
                  <span>Problem</span> · {s1.problem}
                </p>
                <div className="jp-prose">
                  <Paras items={s1.body} />
                </div>
                {/* Two login screens, each on its own panel with a tag, cropped at the bottom */}
                <ScreenPair
                  items={[
                    {
                      image: img.loginKorean,
                      tag: s1.koreanTag,
                      caption: s1.koreanCaption,
                    },
                    {
                      image: img.loginGlobal,
                      tag: s1.globalTag,
                      caption: s1.globalCaption,
                    },
                  ]}
                />
                <aside className="jp-note">
                  <p>{s1.note}</p>
                </aside>
              </div>

              <div className="jp-sub">
                <h3 className="jp-h3">{s2.title}</h3>
                <p className="jp-problem">
                  <span>Problem</span> · {s2.problem}
                </p>
                <div className="jp-prose">
                  <Paras items={s2.body} />
                </div>
                <ScreenPair
                  items={[
                    {
                      image: hostSignup,
                      tag: s2.hostTag,
                      caption: s2.hostTitle,
                    },
                    {
                      image: guestSignup,
                      tag: s2.guestTag,
                      caption: s2.guestTitle,
                    },
                  ]}
                  zoom
                />
                <div className="jp-prose">
                  <p>{s2.notice}</p>
                </div>
                <blockquote className="jp-quote jp-quote--small">
                  <p>“{s2.noticeText}”</p>
                </blockquote>
              </div>

              <div className="jp-sub">
                <h3 className="jp-h3">{s3.title}</h3>
                <p className="jp-problem">
                  <span>Problem</span> · {s3.problem}
                </p>
                <div className="jp-prose">
                  <Paras items={s3.body} />
                </div>
                {/* One dark panel: the booking list cropped below the first, cancelled card */}
                <div className="jp-showcase">
                  <img
                    className="jp-showcase__screen"
                    src={asset(cancelCard.src!)}
                    alt={cancelCard.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </Block>

            {/* 05 Host–Guest Communication */}
            <Block id="communication" label={cm.label} title={cm.title}>
              <div className="jp-prose">
                <Paras items={cm.body} />
              </div>

              <div className="jp-sub">
                <h3 className="jp-h3">{cm.q1.title}</h3>
                <div className="jp-prose">
                  <Paras items={cm.q1.body} />
                </div>
                <div className="jp-showcase jp-showcase--inquiry">
                  <img
                    className="jp-showcase__screen"
                    src={asset(inquiry.src!)}
                    alt={inquiry.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              <div className="jp-sub">
                <h3 className="jp-h3">{cm.q2.title}</h3>
                <div className="jp-prose">
                  <Paras items={cm.q2.body} />
                </div>
                <div className="jp-videos">
                  {/* Host admin prototype: dialog → finish typing → post → snackbar */}
                  <div className="jp-video">
                    <p className="jp-figtitle">{cm.q2.hostFlowTitle}</p>
                    <CaseVideo
                      video={{
                        ...gpAnnouncementVideo[lang === "ko" ? "ko" : "en"],
                        label: cm.q2.videoLabel,
                      }}
                      label={cm.q2.videoLabel}
                    />
                  </div>
                  {/* Guest app prototype: push → My Bookings → event info sheet */}
                  <div className="jp-video">
                    <p className="jp-figtitle">{cm.q2.guestFlowTitle}</p>
                    <CaseVideo
                      video={{
                        ...gpGuestNoticeVideo[lang === "ko" ? "ko" : "en"],
                        label: cm.q2.guestVideoLabel,
                      }}
                      label={cm.q2.guestVideoLabel}
                      portrait
                    />
                  </div>
                </div>
                <aside className="jp-decision">
                  {cm.note.label && (
                    <p className="jp-decision__label">{cm.note.label}</p>
                  )}
                  {cm.note.title && (
                    <p className="jp-decision__title">{cm.note.title}</p>
                  )}
                  <p>{cm.note.text}</p>
                </aside>
              </div>
            </Block>

            {/* 06 Reflections */}
            <Block id="reflections" label={c.reflections.label}>
              <div className="jp-prose">
                <Paras items={c.reflections.body} />
              </div>
            </Block>
          </div>
        </div>

        <a className="jp-next jp-wrap" href={asset(c.next.href)}>
          <span className="jp-eyebrow">{c.next.label}</span>
          <span className="jp-next__title">{c.next.title}</span>
          <span className="jp-next__arrow" aria-hidden="true">
            →
          </span>
        </a>
      </article>
    </ZoomProvider>
  );
}
