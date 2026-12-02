import { aw, awImages, awToc } from "../content/allworkProject";
import { awImageTextKo, awKo } from "../content/allworkProject.ko";
import { asset, homeHref } from "../content/site";
import { useLang } from "../i18n";
import { CaseFigure, ZoomProvider } from "../components/case/CaseFigure";
import {
  Block,
  Paras,
  Rich,
  useActive,
  useReveal,
} from "../components/case/LongForm";
import "./JoiProject.css";
import "./AllworkProject.css";

const tocIds = awToc.map((t) => t.href.slice(1));

/**
 * Two-bar comparison shared by Problem and Outcome: one baseline, rounded bars,
 * the value to notice in the accent color and larger. `arrow` adds a curved arrow
 * from the first bar to the second.
 */
function BarChart({
  title,
  aside,
  bars,
  max = 32,
  arrow = false,
}: {
  title: string;
  aside?: string;
  bars: { label: string; sub?: string; value: number; focus?: boolean }[];
  max?: number;
  arrow?: boolean;
}) {
  return (
    <figure className="aw-chart aw-rv">
      <figcaption className="aw-chart__head">
        <span className="aw-chart__title">{title}</span>
        {aside && <span className="aw-chart__change">{aside}</span>}
      </figcaption>
      <div className="aw-chart__plot" aria-hidden="true">
        {arrow && (
          <svg
            className="aw-chart__arrow"
            viewBox="0 0 136 88"
            focusable="false"
          >
            {/* Tapered arrow: fades in from the tail, solid at the head */}
            <defs>
              <linearGradient
                id="aw-arrow-grad"
                gradientUnits="userSpaceOnUse"
                x1="8"
                y1="8"
                x2="118"
                y2="72"
              >
                <stop offset="0" stopColor="currentColor" stopOpacity="0" />
                <stop
                  offset="0.55"
                  stopColor="currentColor"
                  stopOpacity="0.55"
                />
                <stop offset="1" stopColor="currentColor" stopOpacity="1" />
              </linearGradient>
            </defs>
            <path
              d="M8.1 10.8 L13.8 10.7 L19.5 10.9 L25.0 11.2 L30.3 11.8 L35.5 12.6 L40.5 13.5 L45.4 14.7 L50.2 16.1 L54.8 17.7 L59.2 19.5 L63.5 21.5 L67.5 23.6 L71.5 25.9 L75.2 28.4 L78.8 31.0 L82.1 33.8 L85.4 36.7 L88.4 39.8 L91.2 43.0 L93.9 46.4 L96.4 49.8 L98.6 53.4 L100.7 57.2 L102.7 61.0 L93.9 65.9 L123.2 79.3 L127.1 47.4 L118.4 52.2 L115.5 47.9 L112.4 43.8 L109.1 39.9 L105.6 36.1 L101.9 32.6 L98.1 29.3 L94.1 26.3 L89.9 23.4 L85.6 20.8 L81.2 18.3 L76.6 16.1 L71.9 14.2 L67.1 12.5 L62.2 11.0 L57.2 9.7 L52.0 8.7 L46.8 7.9 L41.5 7.3 L36.1 7.0 L30.6 6.9 L25.0 7.1 L19.4 7.5 L13.7 8.2 L7.9 9.2Z"
              fill="url(#aw-arrow-grad)"
              stroke="url(#aw-arrow-grad)"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </svg>
        )}
        {bars.map((b) => (
          <div
            key={b.label}
            className={`aw-bar${b.focus ? " aw-bar--focus" : ""}`}
          >
            <div className="aw-bar__track">
              <div
                className="aw-bar__fill"
                style={{ height: `${(b.value / max) * 100}%` }}
              >
                <span className="aw-bar__value">{b.value}%</span>
              </div>
            </div>
            <p className="aw-bar__label">
              <strong>{b.label}</strong>
              {b.sub && <span>{b.sub}</span>}
            </p>
          </div>
        ))}
      </div>
      {/* The same numbers for screen readers */}
      <div className="visually-hidden">
        <table>
          <caption>{title}</caption>
          <tbody>
            {bars.map((b) => (
              <tr key={b.label}>
                <th scope="row">
                  {b.label}
                  {b.sub ? ` · ${b.sub}` : ""}
                </th>
                <td>{b.value}%</td>
              </tr>
            ))}
            {aside && (
              <tr>
                <td colSpan={2}>{aside}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

/** Allwork in the long-form layout shared with JOI and the Linemate Guest App. */
export function AllworkProject() {
  const { lang } = useLang();
  const c = lang === "ko" ? awKo : aw;
  const active = useActive(tocIds);
  useReveal();
  const { s1, s2, s3 } = c.solutions;
  const o = c.outcome;

  const img =
    lang === "ko"
      ? (Object.fromEntries(
          Object.entries(awImages).map(([key, im]) => [
            key,
            { ...im, ...awImageTextKo[key as keyof typeof awImages] },
          ]),
        ) as typeof awImages)
      : awImages;

  return (
    <ZoomProvider>
      <article className="jp jp--allwork" aria-labelledby="jp-title">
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
            image={img.home}
            className="jp-fig jp-hero__figure"
            priority
            zoomable={false}
          />
        </header>

        <div className="jp-body jp-wrap">
          <nav className="jp-toc" aria-label={c.tocLabel}>
            <p className="jp-toc__label">{c.tocLabel}</p>
            <ol>
              {awToc.map((t) => (
                <li key={t.href}>
                  <a
                    href={t.href}
                    aria-current={
                      active === t.href.slice(1) ? "true" : undefined
                    }
                  >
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
            </Block>

            {/* 02 Problem */}
            <Block id="problem" label={c.problem.label} title={c.problem.title}>
              <div className="jp-prose">
                <Paras items={c.problem.body} />
              </div>
              <BarChart
                title={c.problem.chartTitle}
                bars={c.problem.bars.map((b, i) => ({ ...b, focus: i === 0 }))}
              />
              <aside className="jp-note aw-insight">
                <p className="jp-note__label">{c.problem.insight.lead}</p>
                <p className="aw-insight__text">{c.problem.insight.text}</p>
              </aside>
            </Block>

            {/* 03 Problem Definition */}
            <Block
              id="definition"
              label={c.definition.label}
              title={c.definition.title}
            >
              <div className="jp-prose">
                <Paras items={c.definition.body} />
              </div>
              <blockquote className="jp-quote jp-quote--small">
                {c.definition.quotes.map((q) => (
                  <p key={q}>{q}</p>
                ))}
              </blockquote>
              <div className="jp-prose">
                <p>
                  {c.definition.gaLead}{" "}
                  <Rich text={c.definition.after.join(" ")} />
                </p>
              </div>
              {/* GA data beside the hypothesis it led to */}
              <div className="aw-evidence">
                <div className="aw-ga aw-rv">
                  <p className="aw-ga__label">{c.definition.stats[0].label}</p>
                  <p className="aw-ga__value">{c.definition.stats[0].value}</p>
                  <ul className="aw-ga__badges">
                    {c.definition.stats.slice(1).map((st) => (
                      <li key={st.label}>
                        {st.label} <strong>{st.value}</strong>
                      </li>
                    ))}
                  </ul>
                </div>
                <aside className="aw-hypo aw-rv">
                  <p className="aw-hypo__label">
                    {c.definition.hypothesis.lead}
                  </p>
                  <p className="aw-hypo__text">
                    {c.definition.hypothesis.text}
                  </p>
                </aside>
              </div>
            </Block>

            {/* 04 UX Strategy: issue → design direction */}
            <Block
              id="strategy"
              label={c.strategy.label}
              title={c.strategy.title}
            >
              <div
                className="aw-strategy"
                role="table"
                aria-label={c.strategy.label}
              >
                <div className="aw-strategy__head" role="row">
                  <span role="columnheader">{c.strategy.issueLabel}</span>
                  <span aria-hidden="true" />
                  <span role="columnheader">{c.strategy.directionLabel}</span>
                </div>
                {c.strategy.rows.map((r, i) => (
                  <div
                    key={r.lead}
                    className="aw-strategy__row aw-rv"
                    role="row"
                  >
                    <p className="aw-strategy__issue" role="cell">
                      <span className="aw-strategy__num" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {r.issue}
                    </p>
                    <span className="aw-strategy__arrow" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        width="20"
                        height="20"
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
                    <p className="aw-strategy__direction" role="cell">
                      <strong>{r.lead}</strong>
                      <span>{r.text}</span>
                    </p>
                  </div>
                ))}
              </div>
            </Block>

            {/* 05 Solutions */}
            <Block id="solutions" label={c.solutions.label}>
              {/* 01 Two paths */}
              <div className="jp-sub">
                <p className="jp-sublabel">Solution 01</p>
                <h3 className="jp-h3 jp-h3--big">{s1.title}</h3>
                <div className="jp-prose">
                  <Paras items={s1.body} />
                </div>
                {/* The redesigned homepage, with the original as a small card over its corner */}
                <figure className="aw-overlap aw-rv">
                  <img
                    className="aw-overlap__after"
                    src={asset(img.home.src!)}
                    alt={img.home.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ aspectRatio: String(img.home.ratio) }}
                  />
                  <figcaption className="aw-overlap__before">
                    <p>
                      <strong>AS IS</strong> {s1.beforeText}
                    </p>
                    <img
                      src={asset(img.homeBefore.src!)}
                      alt={img.homeBefore.alt}
                      loading="lazy"
                      decoding="async"
                      style={{ aspectRatio: String(img.homeBefore.ratio) }}
                    />
                  </figcaption>
                </figure>
                <ol className="aw-points">
                  {s1.points.map((p, i) => (
                    <li key={p.lead} className="aw-rv">
                      <span className="aw-points__num" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <strong>{p.lead}</strong>
                      <span>{p.text}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* 02 Homepage sections, before and after */}
              <div className="jp-sub">
                <p className="jp-sublabel">Solution 02</p>
                <h3 className="jp-h3 jp-h3--big">{s2.title}</h3>
                <div className="jp-prose">
                  <Paras items={s2.body} />
                </div>
                <figure className="aw-sections aw-rv">
                  <div className="aw-sections__col">
                    <p className="aw-sections__title">{s2.beforeTitle}</p>
                    <ul className="aw-pills">
                      {s2.kept.map((k) => (
                        <li key={k}>{k}</li>
                      ))}
                    </ul>
                    <div className="aw-sections__removed">
                      <ul
                        className="aw-pills aw-pills--removed"
                        aria-label={s2.removedLabel}
                      >
                        {s2.removed.map((k) => (
                          <li key={k}>{k}</li>
                        ))}
                      </ul>
                      <p className="aw-sections__note">{s2.removedNote}</p>
                    </div>
                  </div>
                  <span className="aw-sections__arrow" aria-hidden="true">
                    <svg viewBox="0 0 64 12" focusable="false">
                      <path
                        d="M0 6h60M55 1.5 60 6l-5 4.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div className="aw-sections__col aw-sections__col--after">
                    <p className="aw-sections__title">{s2.afterTitle}</p>
                    <div className="aw-sections__kept">
                      <ul className="aw-pills">
                        {s2.kept.map((k) => (
                          <li key={k}>{k}</li>
                        ))}
                        <li className="aw-pills__new">
                          {s2.added}
                          <span>{s2.newTag}</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </figure>
              </div>

              {/* 03 Consistent UI */}
              <div className="jp-sub">
                <p className="jp-sublabel">Solution 03</p>
                <h3 className="jp-h3 jp-h3--big">{s3.title}</h3>
                <div className="jp-prose">
                  <Paras items={s3.body} />
                </div>
                {/* Redesigned screen with the color palette laid over its corner */}
                <img
                  className="aw-showcase aw-rv"
                  src={asset(img.uiAfter.src!)}
                  alt={img.uiAfter.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ aspectRatio: String(img.uiAfter.ratio) }}
                />
                <ul className="aw-cards">
                  {s3.points.map((p, i) => (
                    <li key={p.lead} className="aw-rv">
                      <span className="aw-cards__num">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <strong>{p.lead}</strong>
                      <span>{p.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Block>

            {/* 06 Outcome */}
            <Block id="outcome" label={o.label} title={o.title}>
              <div className="jp-prose">
                <Paras items={o.body} />
              </div>
              <BarChart
                arrow
                title={o.chartTitle}
                aside={o.change}
                bars={[
                  {
                    label: o.before.label,
                    sub: o.before.period,
                    value: o.before.value,
                  },
                  {
                    label: o.after.label,
                    sub: o.after.period,
                    value: o.after.value,
                    focus: true,
                  },
                ]}
              />
            </Block>

            {/* 07 Reflections */}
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
