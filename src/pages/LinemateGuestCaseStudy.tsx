import { guest, guestImages, guestNav, guestUi, heroKo, myEvents } from "../content/linemateGuest";
import { guestImageTextKo, guestKo, guestNavLabelsKo } from "../content/linemateGuest.ko";
import type { CaseImage } from "../content/joi";
import { asset, homeHref } from "../content/site";
import { useLang } from "../i18n";
import { CaseFigure, ZoomProvider } from "../components/case/CaseFigure";
import { ImageCrop } from "../components/case/ImageCrop";
import { Paragraphs, Section, SectionHead, SectionNav, pairColumns } from "../components/case/CaseBlocks";
import "./CaseStudy.css";
import "./LinemateCaseStudy.css";

/** Screens not supplied yet have no `src`; they are left out instead of showing a placeholder. */
const has = (image: CaseImage) => Boolean(image.src);

/** The user's situation that opens each design section, then the decision. */
function Situation({ label, text }: { label: string; text: string }) {
  return (
    <p className="lm-situation">
      <span className="cs-label cs-label--accent">{label}</span>
      {text}
    </p>
  );
}

export function LinemateGuestCaseStudy() {
  const { lang } = useLang();
  const u = guestUi[lang];
  const { hero, problem, signup, inquiry, cancel, scope, outcome } = lang === "ko" ? guestKo : guest;
  // Same files in both languages; Korean swaps in translated alt text.
  const img =
    lang === "ko"
      ? (Object.fromEntries(
          Object.entries(guestImages).map(([key, im]) => [key, { ...im, ...guestImageTextKo[key as keyof typeof guestImages] }]),
        ) as typeof guestImages)
      : guestImages;

  // Each language shows its own cover: English UI on the English page, the earlier Korean cover on the Korean page.
  if (lang === "ko") img.hero = { ...img.hero, ...heroKo };

  const hostHref = asset("/work/linemate-host/index.html");

  return (
    <ZoomProvider>
      <article className="cs cs--linemate" aria-labelledby="intro-title">
        {/* Overview */}
        <section id="intro" className="cs-hero cs-wrap" aria-labelledby="intro-title">
          <a className="cs-back" href={homeHref("#work")}>
            <span aria-hidden="true">←</span> {u.back}
          </a>

          <p className="cs-eyebrow lm-hero-eyebrow">{hero.eyebrow}</p>
          <h1 id="intro-title" className="cs-h1">
            {hero.title}
          </h1>

          <div className="cs-hero__grid">
            <div className="cs-prose">
              <p>{hero.intro}</p>
            </div>
            <dl className="cs-meta" aria-label={u.details}>
              {hero.details.map((row) => (
                <div key={row.term} className="cs-meta__row">
                  <dt>{row.term}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <CaseFigure image={img.hero} caption={hero.caption} className="cs-hero__figure lm-guest-hero" priority />

          {/* The whole guest flow, briefly; the three moments covered here are numbered */}
          <figure className="lm-journey">
            <ol aria-label={hero.flowLabel}>
              {hero.flow.map((f) => (
                <li key={f.step} className={f.mark ? "is-marked" : undefined}>
                  {f.mark && <span className="lm-journey__mark">{f.mark}</span>}
                  {f.step}
                </li>
              ))}
            </ol>
            <figcaption className="case-figure__caption">{hero.flowNote}</figcaption>
          </figure>
        </section>

        <SectionNav
          label={u.navLabel}
          items={guestNav.map((item, i) => ({ ...item, label: lang === "ko" ? guestNavLabelsKo[i] : item.label }))}
        />

        <div className="cs-body cs-wrap">
          {/* Problem */}
          <Section id="problem">
            <SectionHead id="problem" eyebrow={problem.eyebrow} title={problem.title}>
              <Paragraphs items={problem.body} />
            </SectionHead>

            <ol className="lm-moments" aria-label={problem.stepsLabel}>
              {problem.steps.map((s, i) => (
                <li key={s}>
                  <a href={["#signup", "#inquiry", "#cancel"][i]}>
                    <span className="lm-journey__mark">{String(i + 1).padStart(2, "0")}</span>
                    {s}
                  </a>
                </li>
              ))}
            </ol>
          </Section>

          {/* 01 Sign-up */}
          <Section id="signup">
            <SectionHead id="signup" eyebrow={signup.label} title={signup.title}>
              <Situation label={u.situation} text={signup.situation} />
              <Paragraphs items={signup.body} />
            </SectionHead>

            {has(img.hostSignup) && has(img.guestSignup) ? (
              <div className="lm-signup-pair" style={pairColumns(img.hostSignup, img.guestSignup)}>
                <CaseFigure image={img.hostSignup} caption={`${signup.roles[0].role} · ${signup.roles[0].method}`} />
                <CaseFigure image={img.guestSignup} caption={`${signup.roles[1].role} · ${signup.roles[1].method}`} />
              </div>
            ) : (
              <ul className="lm-roles" aria-label={signup.compareLabel}>
                {signup.roles.map((r) => (
                  <li key={r.role}>
                    <p className="lm-steplabel">{r.role}</p>
                    <p className="lm-roles__method">{r.method}</p>
                    <p className="lm-roles__note">{r.note}</p>
                  </li>
                ))}
              </ul>
            )}

            <div className="lm-notice">
              <p className="lm-steplabel">{signup.noticeLabel}</p>
              {has(img.emailNotice) ? (
                <CaseFigure image={img.emailNotice} caption={signup.noticeCaption} />
              ) : (
                <figure className="lm-notice__copy">
                  <blockquote lang={lang}>{signup.notice}</blockquote>
                  <figcaption className="case-figure__caption">{signup.noticeCaption}</figcaption>
                </figure>
              )}
            </div>
          </Section>

          {/* 02 Before booking */}
          <Section id="inquiry">
            <SectionHead id="inquiry" eyebrow={inquiry.label} title={inquiry.title}>
              <Situation label={u.situation} text={inquiry.situation} />
              <Paragraphs items={inquiry.body} />
            </SectionHead>

            {has(img.inquiryEntry) && <CaseFigure image={img.inquiryEntry} caption={inquiry.caption} className="lm-inquiry" />}
          </Section>

          {/* 03 After booking — the largest scene on the page */}
          <Section id="cancel" className="cs-section--feature">
            <SectionHead id="cancel" eyebrow={cancel.label} title={cancel.title}>
              <Situation label={u.situation} text={cancel.situation} />
              <Paragraphs items={cancel.body} />
            </SectionHead>

            <figure className="lm-mycard">
              <div className="lm-mycard__row">
                <div className="lm-mycard__card">
                  <p className="lm-steplabel">{cancel.cardLabel}</p>
                  <ImageCrop src={myEvents.src} base={myEvents.base} rect={myEvents.card} alt={cancel.cardAlt} className="lm-screen lm-mycard__phone" />
                </div>
                <div className="lm-mycard__close">
                  <p className="lm-steplabel">{cancel.closeLabel}</p>
                  <ImageCrop src={myEvents.src} base={myEvents.base} rect={myEvents.banner} alt={cancel.closeAlt} className="lm-screen lm-mycard__zoom" />
                </div>
              </div>
              <figcaption className="case-figure__caption">{cancel.caption}</figcaption>
            </figure>

            <p className="lm-related">
              {cancel.hostLink.text}{" "}
              <a href={hostHref}>
                {cancel.hostLink.label} <span aria-hidden="true">→</span>
              </a>
            </p>
          </Section>

          {/* MVP scope */}
          <Section id="scope">
            <SectionHead id="scope" eyebrow={scope.eyebrow} title={scope.title}>
              <Paragraphs items={scope.body} />
            </SectionHead>

            <dl className="lm-contrast" aria-label={scope.contrastLabel}>
              {scope.contrast.map((c, i) => (
                <div key={c.who} className={`lm-contrast__row${i === 1 ? " is-deferred" : ""}`}>
                  <dt>{c.who}</dt>
                  <dd>
                    <span>{c.text}</span>
                    <span className="lm-contrast__status">{c.status}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Section>

          {/* Outcome */}
          <Section id="outcome">
            <SectionHead id="outcome" eyebrow={outcome.eyebrow} title={outcome.title} />

            <div className="cs-cols cs-cols--2 lm-outcome">
              {[outcome.product, outcome.role].map((o) => (
                <div key={o.label} className="cs-col">
                  <h3 className="cs-h4">{o.label}</h3>
                  <p>{o.text}</p>
                </div>
              ))}
            </div>

            <aside className="cs-question" aria-labelledby="question-label">
              <p id="question-label" className="cs-label cs-label--accent">
                {outcome.questionLabel}
              </p>
              <p className="cs-question__text">{outcome.question}</p>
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
