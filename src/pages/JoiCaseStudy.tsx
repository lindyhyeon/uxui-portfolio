import { type ReactNode } from "react";
import { joi, joiImages, joiNav, joiVideos, type CaseImage } from "../content/joi";
import { joiImageTextKo, joiKo, joiNavLabelsKo, joiUi, joiVideoLabelsKo } from "../content/joi.ko";
import { useLang } from "../i18n";
import { asset, homeHref } from "../content/site";
import { CaseFigure, ZoomProvider } from "../components/case/CaseFigure";
import { CaseVideo } from "../components/case/CaseVideo";
import { Flow, Paragraphs, Section, SectionHead, SectionNav, columnsFor, pairColumns } from "../components/case/CaseBlocks";
import "./CaseStudy.css";

/**
 * Pins on the final Recent Issues card, as % of the image (785 × 601):
 * 1 the issue count, 2 the severity breakdown, 3 the first issue row.
 */
const ISSUE_PINS = [
  { x: 4.2, y: 19 },
  { x: 47, y: 25 },
  { x: 95.5, y: 42.5 },
];

/** A screenshot with numbered pins; the numbers match the list printed next to it. */
function AnnotatedImage({ image, pins, caption }: { image: CaseImage; pins: { x: number; y: number }[]; caption: ReactNode }) {
  return (
    <figure className="case-figure case-figure--surface cs-annot">
      <div className="case-figure__frame cs-annot__frame">
        <div className="cs-annot__canvas" style={{ aspectRatio: String(image.ratio) }}>
          {image.src && <img className="cs-annot__img" src={asset(image.src)} alt={image.alt} loading="lazy" decoding="async" />}
          {pins.map((p, i) => (
            <span key={i} className="cs-pin" style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-hidden="true">
              {i + 1}
            </span>
          ))}
        </div>
      </div>
      <figcaption className="case-figure__caption">{caption}</figcaption>
    </figure>
  );
}

function SelectedMark() {
  const { lang } = useLang();
  return <span className="cs-selected">{joiUi[lang].selected}</span>;
}

/* ——— Page ——— */

export function JoiCaseStudy() {
  const { lang } = useLang();
  const u = joiUi[lang];
  const { hero, problem, operators, action, states, devices, outcome } = lang === "ko" ? joiKo : joi;
  // Same image files and sizes in both languages; Korean swaps in translated alt text.
  const img =
    lang === "ko"
      ? (Object.fromEntries(
          Object.entries(joiImages).map(([key, im]) => [key, { ...im, ...joiImageTextKo[key as keyof typeof joiImages] }]),
        ) as typeof joiImages)
      : joiImages;
  const videoLabel = (key: keyof typeof joiVideos) => (lang === "ko" ? joiVideoLabelsKo[key] : joiVideos[key].label);

  return (
    <ZoomProvider>
      <article className="cs" aria-labelledby="overview-title">
        {/* 1 — Overview: product + core change → metadata → final dashboard */}
        <section id="overview" className="cs-hero cs-wrap" aria-labelledby="overview-title">
          <a className="cs-back" href={homeHref("#work")}>
            <span aria-hidden="true">←</span> {u.back}
          </a>

          <p className="cs-eyebrow">{hero.eyebrow}</p>
          <h1 id="overview-title" className="cs-h1">
            {hero.title}
          </h1>

          <div className="cs-hero__grid">
            <p className="cs-subtitle cs-hero__lead">{hero.body}</p>
            <dl className="cs-meta">
              {hero.metadata.map((row) => (
                <div key={row.term} className="cs-meta__row">
                  <dt>{row.term}</dt>
                  <dd>
                    {row.value.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <CaseFigure image={img.hero} caption={hero.caption} className="cs-wide cs-hero__figure" priority />
        </section>

        <SectionNav
          label={u.navLabel}
          items={joiNav.map((item, i) => ({ ...item, label: lang === "ko" ? joiNavLabelsKo[i] : item.label }))}
        />

        <div className="cs-body cs-wrap">
          {/* 2 — The problem: the previous task, shown once */}
          <Section id="problem">
            <SectionHead id="problem" eyebrow={problem.eyebrow} title={problem.title}>
              <Paragraphs items={problem.body} />
            </SectionHead>

            <CaseFigure image={img.before} caption={problem.caption} />

            <div className="cs-pathbox">
              <p className="cs-label">{problem.pathLabel}</p>
              <Flow steps={problem.path} label={problem.pathLabel} />
            </div>
          </Section>

          {/* 3 — Why operators: heard → saw → agreed */}
          <Section id="operators">
            <SectionHead id="operators" eyebrow={operators.eyebrow} title={operators.title} />

            <div className="cs-why">
              <ol className="cs-why__steps">
                {operators.steps.map((step) => (
                  <li key={step.label}>
                    <p className="cs-label">{step.label}</p>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
              <CaseFigure image={img.cesDemo} caption={operators.photoCaption} frame="none" className="cs-why__photo" />
            </div>
          </Section>

          {/* 4 — From issue to action (featured): before/after → memo → prototypes → activity */}
          <Section id="action" className="cs-section--feature">
            <SectionHead id="action" eyebrow={action.eyebrow} title={action.title}>
              <Paragraphs items={action.body} />
            </SectionHead>

            {/* A. Before / After */}
            <div className="cs-beforeafter">
              <div className="cs-beforeafter__before">
                <p className="cs-label">{action.beforeLabel}</p>
                <CaseFigure image={img.notificationsBefore} caption={action.beforeCaption} />
              </div>
              <span className="cs-beforeafter__arrow" aria-hidden="true">
                →
              </span>
              <div className="cs-beforeafter__after">
                <p className="cs-label cs-label--accent">{action.afterLabel}</p>
                <AnnotatedImage image={img.pathAFrom} pins={ISSUE_PINS} caption={action.afterCaption} />
                <ol className="cs-annotations cs-annotations--pins" aria-label={u.annotationsLabel}>
                  {action.annotations.map((a, i) => (
                    <li key={a.title}>
                      <span className="cs-marker cs-marker--accent" aria-hidden="true">
                        {i + 1}
                      </span>
                      <span>
                        <strong>{a.title}</strong> — {a.text}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <CaseFigure image={img.notificationList} caption={action.listCaption} className="cs-supporting" />

            {/* B. Decision memo */}
            <aside className="cs-memo" aria-labelledby="memo-title">
              <h3 id="memo-title" className="cs-h3">
                {action.memo.title}
              </h3>
              <p>{action.memo.body}</p>
              <p className="cs-note">{action.memo.note}</p>
            </aside>

            {/* C. The two prototypes: question above, result below */}
            <div className="cs-qvideos">
              <h3 className="cs-h3">{action.videosTitle}</h3>
              {action.videos.map((v, i) => (
                <div key={v.key} className="cs-qvideo">
                  <p className="cs-qvideo__question">
                    <span className="cs-label cs-label--accent">{String.fromCharCode(65 + i)}</span>
                    {v.question}
                  </p>
                  <CaseVideo video={joiVideos[v.key as keyof typeof joiVideos]} label={videoLabel(v.key as keyof typeof joiVideos)} caption={v.result} />
                </div>
              ))}
            </div>

            {/* D. Recent Device Activity — kept short */}
            <div className="cs-sub">
              <div className="cs-sub__head">
                <h3 className="cs-h4">{action.activity.title}</h3>
                <div className="cs-prose">
                  <p>{action.activity.body}</p>
                </div>
              </div>
              <ul className="cs-cols cs-cols--3 cs-alternatives">
                {action.activity.alternatives.map((a, i) => (
                  <li key={a.title} className={`cs-option${a.selected ? " cs-option--selected" : ""}`}>
                    <CaseFigure image={[img.activityIssues, img.activityRecent, img.activityCombined][i]} />
                    <p className="cs-h4 cs-option__title">
                      {a.title}
                      {a.selected && <SelectedMark />}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          {/* 5 — Device states & field feedback: identify → limits → feedback */}
          <Section id="states">
            <SectionHead id="states" eyebrow={states.eyebrow} title={states.title} />

            <div className="cs-stage">
              <p className="cs-label cs-label--accent">{states.identify.label}</p>
              <p className="cs-stage__text">{states.identify.text}</p>
              <div className="cs-states__groups">
                {states.groups.map((g, gi) => (
                  <div key={g.label} className="cs-states__group">
                    <p className="cs-label">{g.label}</p>
                    <p className="cs-states__group-text">{g.text}</p>
                    <ul className="cs-states__cards" aria-label={`${u.statesLabel}: ${g.label}`}>
                      {states.cards.slice(gi * 2, gi * 2 + 2).map((c, ci) => (
                        <li key={c}>
                          <CaseFigure image={[img.stateOn, img.stateOff, img.stateOffline, img.stateError][gi * 2 + ci]} frame="none" />
                          <p className="cs-states__name">{c}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="cs-stage">
              <p className="cs-label cs-label--accent">{states.limits.label}</p>
              <div className="cs-detail">
                <CaseFigure image={img.errorDetail} caption={states.limits.caption} />
                <aside className="cs-aside" aria-labelledby="limits-title">
                  <h3 id="limits-title" className="cs-h4">
                    {states.limits.title}
                  </h3>
                  <p>{states.limits.text}</p>
                </aside>
              </div>
            </div>

            <div className="cs-stage">
              <p className="cs-label cs-label--accent">{states.feedback.label}</p>
              <h3 className="cs-h3">{states.feedback.title}</h3>
              <p className="cs-stage__text">{states.feedback.text}</p>
              <div className="cs-route__pair" style={pairColumns(img.offlineState, img.offlineGuide)}>
                <CaseFigure image={img.offlineState} caption={states.feedback.fromCaption} />
                <span className="cs-route__arrow" aria-hidden="true">
                  →
                </span>
                <CaseFigure image={img.offlineGuide} caption={states.feedback.toCaption} />
              </div>
            </div>
          </Section>

          {/* 6 — Scaling across device types */}
          <Section id="devices">
            <SectionHead id="devices" eyebrow={devices.eyebrow} title={devices.title}>
              <Paragraphs items={devices.body} />
            </SectionHead>

            <div className="cs-group">
              <p className="cs-label">{devices.sharedLabel}</p>
              <ul className="cs-shared__list">
                {devices.shared.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <CaseFigure image={img.cardStates} caption={devices.cardCaption} />
            </div>

            <div className="cs-group">
              <p className="cs-label">{devices.specificLabel}</p>
              <ul
                className="cs-cols cs-cols--3 cs-panels"
                style={columnsFor([img.panelAircon, img.panelAirQuality, img.panelSpeaker])}
              >
                {devices.examples.map((e, i) => (
                  <li key={e.label}>
                    <CaseFigure image={[img.panelAircon, img.panelAirQuality, img.panelSpeaker][i]} />
                    <h3 className="cs-h4 cs-panels__label">{e.label}</h3>
                    <p className="cs-panels__text">{e.text}</p>
                  </li>
                ))}
              </ul>
              <p className="cs-applied">{devices.applied}</p>
            </div>

            <CaseFigure image={img.deviceIcons} caption={devices.iconsCaption} className="cs-icons-figure" />
          </Section>

          {/* 7 — Outcome */}
          <Section id="outcome">
            <SectionHead id="outcome" eyebrow={outcome.eyebrow} title={outcome.title}>
              <p>{outcome.body}</p>
            </SectionHead>

            <aside className="cs-question" aria-labelledby="question-label">
              <p id="question-label" className="cs-label cs-label--accent">
                {outcome.questionLabel}
              </p>
              <p className="cs-question__text">{outcome.question}</p>
              <p className="cs-note">{outcome.note}</p>
            </aside>
          </Section>

          <p className="cs-end">
            <a className="cs-back" href={homeHref("#work")}>
              <span aria-hidden="true">←</span> {u.backAll}
            </a>
          </p>
        </div>
      </article>
    </ZoomProvider>
  );
}
