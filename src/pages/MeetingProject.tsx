import { mr, mrImages, mrToc, type MrContent } from "../content/meetingProject";
import { mrImageTextKo, mrKo } from "../content/meetingProject.ko";
import { asset, homeHref } from "../content/site";
import { useLang } from "../i18n";
import { CaseFigure, ZoomProvider } from "../components/case/CaseFigure";
import { Block, Fig, Paras, Rich, useActive, useReveal } from "../components/case/LongForm";
import "./JoiProject.css";
import "./MeetingProject.css";

const tocIds = mrToc.map((t) => t.href.slice(1));
const num = (i: number) => String(i + 1).padStart(2, "0");

type Kind = MrContent["problem"]["groups"][number]["cases"][number]["kind"];

/**
 * Booked time vs. actual use on one shared hour scale (0–100%).
 * A missing bar means that side never happened (no booking, or no one came).
 */
const BARS: Record<Kind, { booked: [number, number] | null; actual: [number, number] | null }> = {
  noshow: { booked: [20, 70], actual: null },
  walkin: { booked: null, actual: [25, 75] },
  early: { booked: [15, 80], actual: [15, 50] },
  late: { booked: [15, 60], actual: [15, 90] },
};

function Bar({ span, kind }: { span: [number, number] | null; kind: "booked" | "actual" }) {
  return (
    <span className={`mr-track mr-track--${kind}`}>
      {span ? (
        <span className="mr-track__fill" style={{ left: `${span[0]}%`, width: `${span[1] - span[0]}%` }} />
      ) : (
        <span className="mr-track__none" aria-hidden="true">
          —
        </span>
      )}
    </span>
  );
}

/** Meeting room automation in the long-form layout shared by the other case studies. */
export function MeetingProject() {
  const { lang } = useLang();
  const c = lang === "ko" ? mrKo : mr;
  const active = useActive(tocIds);
  useReveal();
  const { s1, s2, s3 } = c.solutions;
  const ds = c.system;

  const img =
    lang === "ko"
      ? (Object.fromEntries(
          Object.entries(mrImages).map(([key, im]) => [key, { ...im, ...mrImageTextKo[key as keyof typeof mrImages] }]),
        ) as typeof mrImages)
      : mrImages;

  return (
    <ZoomProvider>
      <article className="jp jp--meeting" aria-labelledby="jp-title">
        {/* Hero */}
        <header className="jp-hero jp-wrap">
          <a className="jp-back" href={homeHref("#work")}>
            <span aria-hidden="true">←</span> {lang === "ko" ? "프로젝트 목록으로" : "Back to work"}
          </a>
          <p className="jp-eyebrow">{c.hero.eyebrow}</p>
          <h1 id="jp-title" className="jp-h1">
            {c.hero.titleLead} <span className="jp-accent">{c.hero.titleAccent}</span>
          </h1>
          <p className="mr-hero__sub">{c.hero.subtitle}</p>
          <dl className="jp-meta">
            {c.hero.meta.map((m) => (
              <div key={m.term}>
                <dt>{m.term}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
          <CaseFigure image={img.hero} className="jp-fig jp-hero__figure" priority zoomable={false} />
        </header>

        <div className="jp-body jp-wrap">
          <nav className="jp-toc" aria-label={c.tocLabel}>
            <p className="jp-toc__label">{c.tocLabel}</p>
            <ol>
              {mrToc.map((t) => (
                <li key={t.href}>
                  <a href={t.href} aria-current={active === t.href.slice(1) ? "true" : undefined}>
                    {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="jp-main">
            {/* 01 Overview */}
            <Block id="overview" label={c.overview.label} title={c.overview.title}>
              <div className="jp-prose">
                <Paras items={c.overview.body} />
              </div>
              <div className="mr-brief aw-rv">
                <blockquote className="mr-brief__quote">
                  <p>{c.overview.quote}</p>
                  <footer>{c.overview.quoteBy}</footer>
                </blockquote>
                <ol className="mr-reqs" aria-label={c.overview.reqLabel}>
                  {c.overview.requirements.map((r, i) => (
                    <li key={r.lead}>
                      <span className="mr-num">{num(i)}</span>
                      <strong>{r.lead}</strong>
                      <span>{r.text}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Block>

            {/* 02 Problem Discovery */}
            <Block id="problem" label={c.problem.label} title={c.problem.title}>
              <div className="jp-prose">
                <Paras items={c.problem.body} />
              </div>
              <div className="mr-problems">
                {c.problem.groups.map((g, gi) => (
                  <section key={g.tag} className="mr-problem aw-rv" aria-labelledby={`mr-problem-${gi}`}>
                    <p className="mr-problem__tag">{g.tag}</p>
                    <h3 className="mr-problem__title" id={`mr-problem-${gi}`}>
                      {g.title}
                    </h3>
                    <ul className="mr-cases">
                      {g.cases.map((cs, ci) => (
                        <li key={cs.kind} className="mr-case">
                          <p className="mr-case__title">
                            <span className="mr-num">{num(gi * 2 + ci)}</span>
                            {cs.title}
                          </p>
                          <div className="mr-case__bars" aria-hidden="true">
                            <span className="mr-case__legend">{c.problem.legend.booked}</span>
                            <Bar span={BARS[cs.kind].booked} kind="booked" />
                            <span className="mr-case__legend">{c.problem.legend.actual}</span>
                            <Bar span={BARS[cs.kind].actual} kind="actual" />
                          </div>
                        </li>
                      ))}
                    </ul>
                    <p className="mr-problem__result">{g.result}</p>
                  </section>
                ))}
              </div>
            </Block>

            {/* 03 Flow Design */}
            <Block id="flow" label={c.flow.label} title={c.flow.title}>
              <div className="jp-prose">
                <Paras items={c.flow.body} />
              </div>
              <ol className="mr-steps aw-rv">
                {c.flow.steps.map((s, i) => (
                  <li key={s.lead} className={i === c.flow.steps.length - 1 ? "is-focus" : undefined}>
                    <span className="mr-steps__dot">{num(i)}</span>
                    <strong>{s.lead}</strong>
                    <span>{s.text}</span>
                  </li>
                ))}
              </ol>
              <Fig image={img.flow} caption={c.flow.caption} />
            </Block>

            {/* 04 Solutions */}
            <Block id="solutions" label={c.solutions.label}>
              <div className="jp-sub">
                <p className="jp-sublabel">Solution 01</p>
                <h3 className="jp-h3 jp-h3--big">{s1.title}</h3>
                <div className="jp-prose">
                  <Paras items={s1.body} />
                </div>
                <Fig image={img.presence} />
                <ol className="mr-points">
                  {s1.points.map((p, i) => (
                    <li key={p.lead} className="aw-rv">
                      <span className="mr-badge">{i + 1}</span>
                      <strong>{p.lead}</strong>
                      <span>{p.text}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="jp-sub">
                <p className="jp-sublabel">Solution 02</p>
                <h3 className="jp-h3 jp-h3--big">{s2.title}</h3>
                <div className="jp-prose">
                  <Paras items={s2.body} />
                </div>
                <Fig image={img.confirm} />
                <figure className="mr-timeline aw-rv">
                  <figcaption className="mr-timeline__label">{s2.timelineLabel}</figcaption>
                  <ol>
                    {s2.timeline.map((t) => (
                      <li key={t.time} className={t.focus ? "is-focus" : undefined}>
                        <span className="mr-timeline__time">{t.time}</span>
                        <span className="mr-timeline__state">{t.state}</span>
                        <span className="mr-timeline__note">{t.note}</span>
                      </li>
                    ))}
                  </ol>
                </figure>
                <aside className="jp-decision">
                  <p className="jp-decision__label">{s2.decision.label}</p>
                  <p className="jp-decision__title">{s2.decision.title}</p>
                  <p>
                    <Rich text={s2.decision.body} />
                  </p>
                </aside>
              </div>

              <div className="jp-sub">
                <p className="jp-sublabel">Solution 03</p>
                <h3 className="jp-h3 jp-h3--big">{s3.title}</h3>
                <div className="jp-prose">
                  <Paras items={s3.body} />
                </div>
                <ol className="mr-chain aw-rv">
                  {s3.steps.map((s, i) => (
                    <li key={s}>
                      <span className="mr-num">{num(i)}</span>
                      {s}
                    </li>
                  ))}
                </ol>
                <Fig image={img.failure} />
              </div>
            </Block>

            {/* 05 AI Assistant */}
            <Block id="ai" label={c.ai.label} title={c.ai.title}>
              <div className="jp-prose">
                <Paras items={c.ai.body} />
              </div>
              <ol className="mr-chats">
                {c.ai.cases.map((a, i) => (
                  <li key={a.title} className="mr-chat aw-rv">
                    <p className="mr-chat__title">
                      <span className="mr-num">{num(i)}</span>
                      {a.title}
                    </p>
                    <p className="mr-chat__text">{a.text}</p>
                    <div className="mr-chat__window">
                      <p className="mr-chat__ask">{a.ask}</p>
                      <div className="mr-chat__reply">
                        <span className="mr-chat__ai" aria-hidden="true">
                          ✦
                        </span>
                        <div>
                          <p>{a.reply}</p>
                          {a.card && (
                            <div className="mr-chat__card">
                              <p className="mr-chat__row">
                                <strong>{a.card.name}</strong>
                                <span>
                                  {a.card.from && (
                                    <>
                                      <s>{a.card.from}</s> →{" "}
                                    </>
                                  )}
                                  <b>{a.card.to}</b>
                                </span>
                              </p>
                              {a.actions.length > 0 && (
                                <p className="mr-chat__actions">
                                  {a.actions.map((x, xi) => (
                                    <span key={x} className={xi === 0 ? (i === 0 ? "is-danger" : "is-primary") : undefined}>
                                      {x}
                                    </span>
                                  ))}
                                </p>
                              )}
                            </div>
                          )}
                          {a.status && (
                            <p className="mr-chat__status">
                              <strong>{a.status.device}</strong>
                              <span className="mr-chat__err">{a.status.text}</span>
                              <span className="mr-chat__tag">{a.status.tag}</span>
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </Block>

            {/* 06 Design System */}
            <Block id="system" label={c.system.label} title={c.system.title}>
              <div className="jp-prose">
                <Paras items={c.system.body} />
              </div>
              <div className="mr-ds">
                <section className="mr-ds__card aw-rv" aria-labelledby="mr-ds-1">
                  <p className="mr-ds__head">
                    <span className="mr-num">01</span>
                    <strong id="mr-ds-1">{ds.tokens.title}</strong>
                  </p>
                  <p className="mr-ds__text">{ds.tokens.text}</p>
                  <div className="mr-ds__tokens">
                    <div>
                      <p className="mr-ds__cap">{ds.tokens.before}</p>
                      <div className="mr-ds__dots" aria-hidden="true">
                        {["#5268ff", "#4c63f0", "#4a64e6", "#5a5fe0"].map((c) => (
                          <i key={c} style={{ background: c }} />
                        ))}
                      </div>
                      <p className="mr-ds__hex">#5268FF · #4C63F0 · #4A64E6 · #5A5FE0</p>
                    </div>
                    <span className="mr-ds__arrow" aria-hidden="true">→</span>
                    <div>
                      <p className="mr-ds__cap">{ds.tokens.after}</p>
                      <dl className="mr-ds__chain">
                        <div>
                          <dt>Primitive</dt>
                          <dd>blue/600</dd>
                        </div>
                        <div>
                          <dt>Semantic</dt>
                          <dd>button/primary/default</dd>
                        </div>
                        <div>
                          <dt>Code</dt>
                          <dd>--button-primary-default</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                  <p className="mr-ds__metric">
                    <span className="mr-ds__value">
                      {ds.tokens.value} <small>{ds.tokens.unit}</small>
                    </span>
                    <strong>{ds.tokens.metric}</strong>
                    <span>{ds.tokens.metricNote}</span>
                  </p>
                </section>

                <section className="mr-ds__card aw-rv" aria-labelledby="mr-ds-2">
                  <p className="mr-ds__head">
                    <span className="mr-num">02</span>
                    <strong id="mr-ds-2">{ds.components.title}</strong>
                  </p>
                  <p className="mr-ds__text">{ds.components.text}</p>
                  <div className="mr-ds__stage">
                    <div className="mr-ds__office" aria-hidden="true">
                      <p className="mr-ds__office-head">
                        <strong>{ds.components.office}</strong>
                        <span className="mr-ds__badge">{ds.components.occupied}</span>
                      </p>
                      <div className="mr-ds__prompt">
                        <p>
                          <strong>{ds.components.prompt}</strong>
                          <small>{ds.components.promptNote}</small>
                        </p>
                        <p className="mr-ds__btns">
                          <span>✳ {ds.components.cold}</span>
                          <span>☀ {ds.components.hot}</span>
                        </p>
                      </div>
                    </div>
                    <ul className="mr-ds__names">
                      <li>Badge/Brand/md</li>
                      <li>FeedbackPrompt</li>
                      <li>Button/Secondary/md</li>
                    </ul>
                  </div>
                </section>
              </div>
            </Block>

            {/* 07 Outcome */}
            <Block id="outcome" label={c.outcome.label} title={c.outcome.title}>
              <div className="jp-prose">
                <Paras items={c.outcome.body} />
              </div>
              <ul className="mr-stats">
                {c.outcome.stats.map((s) => (
                  <li key={s.label} className="aw-rv">
                    <span className="mr-stats__value">{s.value}</span>
                    <strong>{s.label}</strong>
                    <span>{s.note}</span>
                  </li>
                ))}
              </ul>
              <p className="mr-footnote">{c.outcome.footnote}</p>
            </Block>

            {/* 08 Reflections */}
            <Block id="reflections" label={c.reflections.label}>
              <div className="jp-prose">
                <Paras items={c.reflections.body} />
              </div>
            </Block>
          </div>
        </div>

        <a className="jp-next jp-wrap" href={asset(c.next.href)}>
          <span className="jp-eyebrow">{c.next.label}</span>
          <span className="jp-next__title">
            <Rich text={c.next.title} />
          </span>
          <span className="jp-next__arrow" aria-hidden="true">
            →
          </span>
        </a>
      </article>
    </ZoomProvider>
  );
}
