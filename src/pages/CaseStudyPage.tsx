import { Link, Navigate, useParams } from 'react-router-dom'
import { caseStudies } from '../data/caseStudies'
import { Reveal } from '../components/ui'

export default function CaseStudyPage() {
  const { slug } = useParams()
  const cs = caseStudies.find((c) => c.slug === slug)
  if (!cs) return <Navigate to="/" replace />

  const idx = caseStudies.indexOf(cs)
  const next = caseStudies[(idx + 1) % caseStudies.length]

  return (
    <article className="pt-32 md:pt-40">
      {/* Header */}
      <header className="mx-auto max-w-4xl px-6">
        <Reveal>
          <Link to="/#work" className="font-mono text-xs text-slateblue hover:text-navy">
            ← All case studies
          </Link>
          <p className="mt-6 inline-flex rounded-full bg-teal/10 px-3 py-1 font-mono text-xs font-medium text-teal">
            {cs.tag}
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-navy md:text-6xl">
            {cs.title}
          </h1>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-inksoft">{cs.oneLiner}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {[
              ['Customer', cs.customer],
              ['My Role', cs.role],
              ['Scope', cs.scope],
            ].map(([k, v]) => (
              <div key={k} className="bg-white px-6 py-4">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-inksoft">{k}</dt>
                <dd className="mt-1 text-sm font-medium text-navy">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </header>

      {/* Hero image */}
      <Reveal delay={0.15}>
        <figure className="mx-auto mt-12 max-w-5xl px-6">
          <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_rgba(30,58,95,0.1)]">
            <img src={cs.heroImage} alt={cs.heroCaption} className="w-full" />
          </div>
          <figcaption className="mt-3 text-center font-mono text-xs text-inksoft">{cs.heroCaption}</figcaption>
        </figure>
      </Reveal>

      {/* Headline metrics */}
      <Reveal>
        <div className="mx-auto mt-14 grid max-w-4xl gap-px overflow-hidden rounded-2xl border border-line bg-line px-0 sm:grid-cols-3" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
          {cs.metrics.map((m) => (
            <div key={m.label} className="bg-white px-6 py-6 text-center">
              <p className="font-display text-2xl font-semibold text-teal">{m.value}</p>
              <p className="mt-1 text-xs leading-snug text-inksoft">{m.label}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Summary */}
      <Reveal>
        <p className="mx-auto mt-14 max-w-3xl px-6 font-display text-xl leading-relaxed text-ink md:text-2xl">
          {cs.summary}
        </p>
      </Reveal>

      {/* Sections */}
      <div className="mx-auto mt-20 max-w-3xl space-y-20 px-6">
        {cs.sections.map((s, i) => (
          <Reveal key={s.title}>
            <section>
              <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-teal">
                {String(i + 1).padStart(2, '0')} — {s.kicker}
              </p>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-navy md:text-3xl">
                {s.title}
              </h2>
              <div className="mt-5 space-y-4">
                {s.paras.map((p) => (
                  <p key={p.slice(0, 32)} className="text-[16.5px] leading-[1.75] text-ink/90">
                    {p}
                  </p>
                ))}
              </div>

              {s.bullets && (
                <ul className="mt-6 space-y-3">
                  {s.bullets.map((b) => (
                    <li key={b.slice(0, 32)} className="flex gap-3 text-[15px] leading-relaxed text-ink/90">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden />
                      {b}
                    </li>
                  ))}
                </ul>
              )}

              {s.quote && (
                <blockquote className="mt-8 border-l-2 border-teal pl-6 font-display text-xl italic leading-relaxed text-navy">
                  “{s.quote}”
                </blockquote>
              )}

              {s.stats && (
                <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
                  {s.stats.map((st) => (
                    <div key={st.label} className="bg-paper px-5 py-4">
                      <p className="font-display text-xl font-semibold text-navy">{st.value}</p>
                      <p className="mt-0.5 text-xs text-inksoft">{st.label}</p>
                    </div>
                  ))}
                </div>
              )}

              {s.image && (
                <figure className="mt-10">
                  <div className="overflow-hidden rounded-xl border border-line bg-white shadow-[0_16px_40px_rgba(30,58,95,0.08)]">
                    <img src={s.image.src} alt={s.image.caption} loading="lazy" className="w-full" />
                  </div>
                  <figcaption className="mt-3 font-mono text-xs text-inksoft">{s.image.caption}</figcaption>
                </figure>
              )}
            </section>
          </Reveal>
        ))}

        {/* Lessons */}
        <Reveal>
          <section className="rounded-2xl border border-line bg-white p-8 md:p-10">
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-teal">
              Lessons Learned
            </p>
            <ul className="space-y-4">
              {cs.lessons.map((l, i) => (
                <li key={l.slice(0, 32)} className="flex gap-4">
                  <span className="font-display text-lg font-semibold text-slateblue">0{i + 1}</span>
                  <p className="text-[15.5px] leading-relaxed text-ink/90">{l}</p>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      </div>

      {/* Next case study */}
      <Reveal>
        <div className="mx-auto mt-20 max-w-3xl px-6 pb-24">
          <Link
            to={`/work/${next.slug}`}
            className="group flex items-center justify-between rounded-2xl border border-line bg-white p-8 transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(30,58,95,0.1)]"
          >
            <div>
              <p className="font-mono text-xs text-inksoft">Next case study</p>
              <p className="mt-1 font-display text-2xl font-semibold text-navy">{next.title}</p>
            </div>
            <span className="text-2xl text-action transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </Reveal>
    </article>
  )
}
