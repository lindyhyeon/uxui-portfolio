import { joiImages, joiVideos, type CaseImage } from "../content/joi";
import { joiImageTextKo, joiVideoLabelsKo } from "../content/joi.ko";
import { jp, jpToc } from "../content/joiProject";
import { jpKo } from "../content/joiProject.ko";
import { asset, homeHref } from "../content/site";
import { useLang } from "../i18n";
import { CaseFigure, ZoomProvider } from "../components/case/CaseFigure";
import { CaseVideo } from "../components/case/CaseVideo";
import {
  Block,
  Fig,
  Paras,
  Rich,
  useActive,
  useReveal,
} from "../components/case/LongForm";
import { PanelSwap } from "../components/case/PanelSwap";
import "./JoiProject.css";

const tocIds = jpToc.map((t) => t.href.slice(1));

export function JoiProject() {
  const { lang } = useLang();
  const c = lang === "ko" ? jpKo : jp;
  const active = useActive(tocIds);
  useReveal();

  // Same files in both languages; Korean swaps in translated alt text.
  const img =
    lang === "ko"
      ? (Object.fromEntries(
          Object.entries(joiImages).map(([key, im]) => [
            key,
            { ...im, ...joiImageTextKo[key as keyof typeof joiImages] },
          ]),
        ) as typeof joiImages)
      : joiImages;
  // Korean screens for the hero and the status examples (same shots, Korean UI copy)
  const koShot = (im: CaseImage, src: string, ratio: number): CaseImage =>
    lang === "ko" ? { ...im, src, ratio } : im;
  const shots = {
    hero: koShot(img.hero, "/images/joi/ko/dashboard-final.svg", 886 / 563),
    errorDetail: koShot(
      img.errorDetail,
      "/images/joi/ko/error-detail.svg",
      440 / 626,
    ),
    offlineState: koShot(
      img.offlineState,
      "/images/joi/ko/offline-device.svg",
      642 / 861,
    ),
    // Error / Offline cards: Korean and English versions of the same 218×136 card
    stateError: {
      ...img.stateError,
      src:
        lang === "ko"
          ? "/images/joi/ko/state-error.svg"
          : "/images/joi/card-error-en.svg",
      ratio: 218 / 136,
    },
    stateOffline: {
      ...img.stateOffline,
      src:
        lang === "ko"
          ? "/images/joi/ko/state-offline.svg"
          : "/images/joi/card-offline-en.svg",
      ratio: 218 / 136,
    },
    // Before / after cards share one frame size so the pair lines up
    notificationsBefore: koShot(
      img.notificationsBefore,
      "/images/joi/ko/recent-notifications.svg",
      262 / 201,
    ),
    pathAFrom: koShot(
      img.pathAFrom,
      "/images/joi/ko/recent-issues.svg",
      262 / 201,
    ),
    panelAircon: koShot(
      img.panelAircon,
      "/images/joi/ko/panel-aircon.svg",
      538 / 639,
    ),
    panelAirQuality: koShot(
      img.panelAirQuality,
      "/images/joi/ko/panel-air-quality.svg",
      324 / 368,
    ),
    panelSpeaker: koShot(
      img.panelSpeaker,
      "/images/joi/ko/panel-speaker.svg",
      302 / 367,
    ),
    notificationList: koShot(
      img.notificationList,
      "/images/joi/ko/notification-list.svg",
      1353 / 846,
    ),
  };
  // Korean recordings of the same two prototype flows
  const videos =
    lang === "ko"
      ? {
          pathA: {
            ...joiVideos.pathA,
            src: "/videos/joi/ko/flow-issue-details.mp4",
            poster: "/videos/joi/ko/flow-issue-details-poster.webp",
            ratio: 2000 / 1202,
          },
          pathB: {
            ...joiVideos.pathB,
            src: "/videos/joi/ko/flow-error-list.mp4",
            poster: "/videos/joi/ko/flow-error-list-poster.webp",
            ratio: 2000 / 1202,
          },
        }
      : joiVideos;
  const videoLabel = (key: keyof typeof joiVideos) =>
    lang === "ko" ? joiVideoLabelsKo[key] : joiVideos[key].label;
  const { s1, s2, s3 } = c.solutions;

  return (
    <ZoomProvider>
      <article className="jp" aria-labelledby="jp-title">
        {/* Hero */}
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
          <CaseFigure
            image={shots.hero}
            className="jp-fig jp-hero__figure"
            priority
            zoomable={false}
          />
        </header>

        <div className="jp-body jp-wrap">
          {/* Contents: sticky beside the text on wide screens, a wrapped list on phones */}
          <nav className="jp-toc" aria-label={c.tocLabel}>
            <p className="jp-toc__label">{c.tocLabel}</p>
            <ol>
              {jpToc.map((t, i) => (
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
            <Block
              id="overview"
              label={c.overview.label}
              title={c.overview.title}
            >
              <div className="jp-prose">
                <Paras items={c.overview.body} />
              </div>
            </Block>

            {/* 02 Discovery */}
            <Block
              id="discovery"
              label={c.discovery.label}
              title={c.discovery.title}
            >
              <div className="jp-prose">
                <Paras items={c.discovery.body} />
              </div>
              <blockquote className="jp-quote jp-quote--small">
                {c.discovery.quotes.map((q) => (
                  <p key={q}>{q}</p>
                ))}
              </blockquote>
              <div className="jp-prose">
                <Paras items={c.discovery.after} />
              </div>
              {/* One booth photo beside what the questions added up to */}
              <figure className="jp-insight">
                <div className="jp-insight__photo">
                  <Fig image={img.cesDemo} />
                </div>
                <div className="jp-insight__side">
                  <div className="jp-needs">
                    <p className="jp-needs__label">{c.discovery.needsLabel}</p>
                    <ul>
                      {c.discovery.needs.map((n) => (
                        <li key={n}>
                          <svg
                            viewBox="0 0 16 16"
                            width="16"
                            height="16"
                            aria-hidden="true"
                            focusable="false"
                          >
                            <path
                              d="M3.5 8.4l2.9 2.9 6.1-6.6"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          {n}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="jp-target">
                    <p className="jp-target__label">
                      {c.discovery.targetLabel}
                    </p>
                    <p className="jp-target__title">
                      {c.discovery.targetTitle}
                    </p>
                    <p className="jp-target__text">{c.discovery.targetText}</p>
                  </div>
                </div>
                <figcaption className="jp-caption">
                  {c.discovery.photoCaption}
                </figcaption>
              </figure>
            </Block>

            {/* 03 User Flow */}
            <Block id="flow" label={c.flow.label} title={c.flow.title}>
              <div className="jp-prose">
                <Paras items={c.flow.body} />
              </div>
              {/* Operator workflow: step → problem in the existing UI → design direction */}
              <figure className="jp-journey">
                <div className="jp-journey__line" aria-hidden="true" />
                <ol className="jp-journey__steps">
                  {c.flow.steps.map((st, i) => (
                    <li key={st.title} className="jp-journey__step">
                      <p className="jp-journey__head">
                        <span className="jp-journey__num">
                          {c.flow.stepWord} {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="jp-journey__title">{st.title}</span>
                      </p>
                      <span className="jp-journey__dot" aria-hidden="true" />
                      <div className="jp-journey__problem">
                        <p className="jp-journey__problem-title">
                          <svg
                            viewBox="0 0 16 16"
                            width="16"
                            height="16"
                            aria-hidden="true"
                            focusable="false"
                          >
                            <path d="M8 1.5 15 14H1L8 1.5Z" fill="#f04452" />
                            <path
                              d="M8 6v4"
                              stroke="#fff"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                            />
                            <circle cx="8" cy="12" r="0.9" fill="#fff" />
                          </svg>
                          {st.problem}
                        </p>
                        <p className="jp-journey__problem-detail">
                          {st.detail}
                        </p>
                      </div>
                      <span className="jp-journey__down" aria-hidden="true" />
                      <div className="jp-journey__solution">
                        <span>
                          {c.flow.solutionWord} {String(i + 1).padStart(2, "0")}
                        </span>
                        <strong>{st.solution}</strong>
                      </div>
                    </li>
                  ))}
                </ol>
              </figure>
            </Block>

            {/* 04 Solutions */}
            <Block id="solutions" label={c.solutions.label}>
              {/* 01 Status labels */}
              <div className="jp-sub">
                <p className="jp-sublabel">Solution 01</p>
                <h3 className="jp-h3 jp-h3--big">{s1.title}</h3>
                <div className="jp-prose">
                  <Paras items={s1.body} />
                </div>
                <PanelSwap
                  items={s1.detailTypes.map((t, i) => ({
                    ...t,
                    image: [shots.errorDetail, shots.offlineState][i],
                    intro: [shots.stateError, shots.stateOffline][i],
                  }))}
                />
                <aside className="jp-note">
                  <p className="jp-note__label">{s1.noteLabel}</p>
                  <p>{s1.note}</p>
                </aside>
              </div>

              {/* 02 Recent Issues */}
              <div className="jp-sub">
                <p className="jp-sublabel">Solution 02</p>
                <h3 className="jp-h3 jp-h3--big">{s2.title}</h3>
                <div className="jp-prose">
                  <Paras items={s2.body} />
                </div>
                <div className="jp-pair jp-pair--compare">
                  <div>
                    <p className="jp-tag jp-tag--desc">
                      <strong>{s2.beforeLabel}</strong> · {s2.beforeText}
                    </p>
                    <Fig image={shots.notificationsBefore} />
                  </div>
                  <span className="jp-compare__arrow" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      width="24"
                      height="24"
                      focusable="false"
                    >
                      <path
                        d="M4 12h15M13 6l6 6-6 6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="jp-tag jp-tag--desc jp-tag--accent">
                      <strong>{s2.afterLabel}</strong> · {s2.afterText}
                    </p>
                    <Fig image={shots.pathAFrom} />
                  </div>
                </div>

                <aside className="jp-decision">
                  <p className="jp-decision__label">{s2.decision.label}</p>
                  <p className="jp-decision__title">{s2.decision.title}</p>
                  <p>
                    <Rich text={s2.decision.body} />
                  </p>
                </aside>
                <div className="jp-prose">
                  <p>{s2.after}</p>
                </div>
                <Fig image={shots.notificationList} />
              </div>

              {/* 03 Paths from Home */}
              <div className="jp-sub jp-sub--tight">
                <p className="jp-sublabel">Solution 03</p>
                <h3 className="jp-h3 jp-h3--big">{s3.title}</h3>
                <div className="jp-prose">
                  <Paras items={s3.body} />
                </div>
                <div className="jp-videos">
                  <div className="jp-video">
                    <p className="jp-figtitle">A · {s3.videoA}</p>
                    <p className="jp-figdesc">{s3.videoADesc}</p>
                    <CaseVideo
                      video={videos.pathA}
                      label={videoLabel("pathA")}
                    />
                  </div>
                  <div className="jp-video">
                    <p className="jp-figtitle">B · {s3.videoB}</p>
                    <p className="jp-figdesc">{s3.videoBDesc}</p>
                    <CaseVideo
                      video={videos.pathB}
                      label={videoLabel("pathB")}
                    />
                  </div>
                </div>

                <div className="jp-shortcut">
                  {s3.stepsLabel && (
                    <p className="jp-note__label">{s3.stepsLabel}</p>
                  )}
                  <p className="jp-shortcut__title">{s3.stepsTitle}</p>
                  <dl>
                    <div className="jp-shortcut__row">
                      <dt>{s3.beforeLabel}</dt>
                      <dd>
                        <ol className="jp-chips" aria-label={s3.beforeLabel}>
                          {s3.before.map((s) => (
                            <li key={s}>{s}</li>
                          ))}
                        </ol>
                      </dd>
                    </div>
                    <div className="jp-shortcut__row is-after">
                      <dt>{s3.afterLabel}</dt>
                      <dd>
                        <ol className="jp-chips" aria-label={s3.afterLabel}>
                          {s3.after.map((s) => (
                            <li key={s}>{s}</li>
                          ))}
                        </ol>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </Block>

            {/* 05 Feedback & Iteration */}
            <Block
              id="feedback"
              label={c.feedback.label}
              title={c.feedback.title}
            >
              <div className="jp-prose">
                <Paras items={c.feedback.body} />
              </div>
              <blockquote className="jp-quote">
                <p>{c.feedback.quote.text}</p>
                <footer>— {c.feedback.quote.cite}</footer>
              </blockquote>
              <div className="jp-prose">
                <Paras items={c.feedback.after} />
              </div>
              <Fig
                image={{
                  id: "J2",
                  request: "",
                  alt: c.feedback.guideAlt,
                  ratio: 874 / 861,
                  src:
                    lang === "ko"
                      ? "/images/joi/ko/offline-troubleshoot.svg"
                      : "/images/joi/offline-troubleshoot.svg",
                }}
                className="jp-fig--guide"
              />
            </Block>

            {/* 06 UI Standardization */}
            <Block
              id="standard"
              label={c.standard.label}
              title={c.standard.title}
            >
              <div className="jp-prose">
                <Paras items={c.standard.body} />
              </div>
              {/* Steps on one line, with a pulse running along it */}
              <ol className="jp-process">
                {c.standard.steps.map((s) => {
                  const [num, name] = s.label.split(" / ");
                  return (
                    <li key={s.label}>
                      <p className="jp-process__label">Step {num}</p>
                      <span className="jp-process__dot" aria-hidden="true" />
                      <p className="jp-process__name">{name}</p>
                      <p className="jp-process__text">{s.text}</p>
                    </li>
                  );
                })}
              </ol>
              <div className="jp-group">
                <p className="jp-figtitle">{c.standard.cardsCaption}</p>
                <ul className="jp-cardtypes">
                  {c.standard.cardTypes.map((t, i) => (
                    <li key={t.name}>
                      <p className="jp-cardtypes__name">{t.name}</p>
                      <img
                        src={asset(
                          `/images/joi/${lang === "ko" ? "ko/" : ""}card-type-${["toggle", "button", "step", "slider"][i]}.svg`,
                        )}
                        alt={t.alt}
                        loading="lazy"
                        decoding="async"
                      />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="jp-group">
                <p className="jp-figtitle">{c.standard.panelsCaption}</p>
                <PanelSwap
                  items={c.standard.panelTypes.map((t, i) => ({
                    ...t,
                    image: [
                      shots.panelAircon,
                      shots.panelAirQuality,
                      shots.panelSpeaker,
                    ][i],
                  }))}
                />
              </div>
              <div className="jp-group">
                <div className="jp-fighead">
                  <p className="jp-figtitle">{c.standard.icons}</p>
                  <p className="jp-figdesc">{c.standard.iconsNote}</p>
                </div>
                <Fig image={img.deviceIcons} className="jp-fig--icons" />
              </div>
            </Block>

            {/* 07 Outcome */}
            <Block id="outcome" label={c.outcome.label} title={c.outcome.title}>
              <blockquote className="jp-quote jp-quote--large">
                <p>{c.outcome.quote.text}</p>
                <footer>— {c.outcome.quote.cite}</footer>
              </blockquote>
              <div className="jp-results">
                {c.outcome.items.map((o) => (
                  <div key={o.lead} className="jp-result">
                    <p className="jp-result__figure">
                      {o.figure}
                      <span>{o.unit}</span>
                    </p>
                    <p className="jp-result__lead">{o.lead}</p>
                    <p className="jp-result__text">{o.text}</p>
                  </div>
                ))}
              </div>
            </Block>

            {/* 08 Reflections */}
            <Block id="reflections" label={c.reflections.label}>
              <div className="jp-prose">
                <Paras items={c.reflections.body} />
              </div>
            </Block>
          </div>
        </div>

        {/* Next case study */}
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
