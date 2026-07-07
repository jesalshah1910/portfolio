import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Reveal, SectionHeading } from './ui'
import { hero, about, process, ai, skills, journey, testimonials, contact, site } from '../data/site'
import { caseStudies, futureAI } from '../data/caseStudies'

/* ================= HERO ================= */

function HeroIllustration() {
  const reduce = useReducedMotion()
  // Abstract decision-funnel: thousands of options converge into one chosen package.
  const rows = [0, 1, 2, 3, 4, 5, 6, 7]
  return (
    <svg viewBox="0 0 420 340" className="h-auto w-full max-w-md" role="img" aria-label="Illustration: thousands of options filtered into one decision">
      <defs>
        <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4F6D8A" stopOpacity="0.12" />
          <stop offset="1" stopColor="#0F766E" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      {/* option grid */}
      {rows.map((r) =>
        [0, 1, 2, 3, 4, 5].map((c) => (
          <motion.rect
            key={`${r}-${c}`}
            x={16 + c * 26}
            y={30 + r * 34}
            width="16"
            height="16"
            rx="4"
            fill={(r + c) % 3 === 0 ? '#4F6D8A' : '#D7DEE6'}
            initial={reduce ? undefined : { opacity: 0.3 }}
            animate={reduce ? undefined : { opacity: [0.3, 0.9, 0.3] }}
            transition={{ duration: 3.2, repeat: Infinity, delay: (r * 6 + c) * 0.12 }}
          />
        )),
      )}
      {/* funnel beam */}
      <path d="M180 30 L300 120 L300 220 L180 310 Z" fill="url(#beam)" />
      {/* constraint gates */}
      {[120, 170, 220].map((y, i) => (
        <g key={y}>
          <rect x="296" y={y} width="8" height="40" rx="3" fill="#1E3A5F" opacity={0.85 - i * 0.18} />
        </g>
      ))}
      {/* chosen package */}
      <motion.g
        initial={reduce ? undefined : { scale: 0.94 }}
        animate={reduce ? undefined : { scale: [0.94, 1, 0.94] }}
        transition={{ duration: 4, repeat: Infinity }}
        style={{ transformOrigin: '364px 170px' }}
      >
        <rect x="336" y="142" width="56" height="56" rx="12" fill="#0F766E" />
        <path d="M352 170 l8 8 l16 -16" stroke="#FAFAF8" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
      <text x="364" y="222" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#6B7280">
        1 decision
      </text>
      <text x="90" y="316" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#6B7280">
        27,000+ options
      </text>
    </svg>
  )
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28" id="top">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 font-mono text-xs tracking-wide text-slateblue">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              {hero.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-navy md:text-6xl">
              {hero.headline}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-inksoft">{hero.sub}</p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap gap-3">
              {hero.ctas.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className={
                    c.primary
                      ? 'rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-action hover:shadow-md'
                      : 'rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-slateblue/40 hover:shadow-sm'
                  }
                >
                  {c.label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.2} className="hidden justify-center md:flex">
          <HeroIllustration />
        </Reveal>
      </div>

      <Reveal delay={0.3}>
        <div className="mx-auto mt-16 max-w-6xl px-6">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            {hero.stats.map((s) => (
              <div key={s.label} className="bg-white px-6 py-5">
                <p className="font-display text-2xl font-semibold text-navy">{s.value}</p>
                <p className="mt-1 text-xs leading-snug text-inksoft">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/* ================= ABOUT ================= */

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading kicker="Philosophy" title={about.title} sub={about.intro} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {about.principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(30,58,95,0.08)]">
                <p className="mb-3 font-mono text-xs text-teal">0{i + 1}</p>
                <h3 className="font-display text-xl font-semibold text-navy">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-inksoft">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ================= WORK ================= */

export function Work() {
  const flagship = caseStudies[0]
  const rest = caseStudies.slice(1)
  return (
    <section id="work" className="scroll-mt-24 border-y border-line bg-white/60 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          kicker="Featured Case Studies"
          title="Products that changed how experts decide"
          sub="Real enterprise products, real factories, real screenshots. Each case study opens into the full story — problem, discovery, trade-offs, impact."
        />

        {/* Flagship */}
        <Reveal>
          <Link
            to={`/work/${flagship.slug}`}
            className="group mb-8 block overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(30,58,95,0.12)]"
          >
            <div className="grid md:grid-cols-2">
              <div className="flex flex-col justify-center p-8 md:p-12">
                <p className="mb-4 inline-flex w-fit rounded-full bg-teal/10 px-3 py-1 font-mono text-xs font-medium text-teal">
                  {flagship.tag}
                </p>
                <h3 className="font-display text-3xl font-semibold tracking-tight text-navy md:text-4xl">
                  {flagship.title}
                </h3>
                <p className="mt-4 text-[17px] leading-relaxed text-inksoft">{flagship.oneLiner}</p>
                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                  {flagship.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="font-display text-lg font-semibold text-teal">{m.value}</p>
                      <p className="text-xs text-inksoft">{m.label}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-8 text-sm font-semibold text-action">
                  Read the full case study
                  <span className="inline-block transition-transform group-hover:translate-x-1"> →</span>
                </p>
              </div>
              <div className="relative min-h-[260px] overflow-hidden border-t border-line md:border-l md:border-t-0">
                <img
                  src={flagship.heroImage}
                  alt={flagship.heroCaption}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </Link>
        </Reveal>

        {/* Others */}
        <div className="grid gap-6 md:grid-cols-3">
          {rest.map((cs, i) => (
            <Reveal key={cs.slug} delay={i * 0.08}>
              <Link
                to={`/work/${cs.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(30,58,95,0.1)]"
              >
                <div className="relative h-44 overflow-hidden border-b border-line">
                  <img
                    src={cs.heroImage}
                    alt={cs.heroCaption}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="mb-3 font-mono text-[11px] font-medium text-teal">{cs.tag}</p>
                  <h3 className="font-display text-xl font-semibold text-navy">{cs.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-inksoft">{cs.oneLiner}</p>
                  <p className="mt-4 text-sm font-semibold text-action">
                    Case study
                    <span className="inline-block transition-transform group-hover:translate-x-1"> →</span>
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Future AI teaser */}
        <Reveal delay={0.1}>
          <div className="mt-8 rounded-2xl border border-dashed border-slateblue/40 bg-paper p-7 md:p-8">
            <p className="mb-2 font-mono text-[11px] font-medium text-teal">{futureAI.tag}</p>
            <h3 className="font-display text-xl font-semibold text-navy">{futureAI.title}</h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-inksoft">{futureAI.body}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ================= PROCESS ================= */

export function Process() {
  return (
    <section id="process" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading kicker="Product Thinking" title={process.title} sub={process.sub} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.05}>
              <div className="relative h-full rounded-2xl border border-line bg-white p-6">
                <p className="mb-3 font-mono text-xs text-teal">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="text-[15px] font-semibold text-navy">{s.name}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-inksoft">{s.detail}</p>
                {i < process.steps.length - 1 && (
                  <span className="absolute -right-3.5 top-1/2 hidden -translate-y-1/2 text-line lg:block" aria-hidden>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#4F6D8A" strokeWidth="1.5">
                      <path d="M2 7h9M8 3.5L11.5 7 8 10.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ================= AI ================= */

export function AISection() {
  return (
    <section id="ai" className="scroll-mt-24 border-y border-line bg-navy py-20 text-white md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 md:mb-16">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-teal-300" style={{ color: '#5EEAD4' }}>
            AI Practice
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">{ai.title}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70">{ai.sub}</p>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ai.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-7 transition-colors duration-300 hover:bg-white/10">
                <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-white/70">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ================= SKILLS ================= */

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          kicker="Capabilities"
          title={skills.title}
          sub="No logo walls. Just what I actually use to discover, decide and ship."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.groups.map((g, i) => (
            <Reveal key={g.name} delay={i * 0.05}>
              <div className="h-full rounded-2xl border border-line bg-white p-6">
                <h3 className="mb-4 font-display text-lg font-semibold text-navy">{g.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line bg-paper px-3 py-1.5 text-[13px] font-medium text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ================= JOURNEY ================= */

export function Journey() {
  return (
    <section id="journey" className="scroll-mt-24 border-y border-line bg-white/60 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading kicker="Career Journey" title={journey.title} sub={journey.sub} />
        <div className="relative">
          <div className="absolute bottom-4 left-[7px] top-4 w-px bg-line md:left-1/2" aria-hidden />
          <div className="space-y-10">
            {journey.stages.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.06}>
                <div
                  className={`relative flex flex-col gap-2 pl-8 md:w-1/2 md:pl-0 ${
                    i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:ml-auto md:pl-12'
                  }`}
                >
                  <span
                    className={`absolute top-1.5 h-3.5 w-3.5 rounded-full border-[3px] border-teal bg-paper ${
                      i % 2 === 0 ? 'left-0 md:left-auto md:-right-[7px]' : 'left-0 md:-left-[7px]'
                    }`}
                    aria-hidden
                  />
                  <p className="font-mono text-xs text-slateblue">Stage {i + 1}</p>
                  <h3 className="font-display text-xl font-semibold text-navy">{s.name}</h3>
                  <p className="text-sm leading-relaxed text-inksoft">{s.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================= TESTIMONIALS ================= */

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading kicker="Recommendations" title={testimonials.title} sub={testimonials.sub} />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.cards.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <figure className="flex h-full flex-col rounded-2xl border border-line bg-white p-7">
                <svg width="28" height="22" viewBox="0 0 28 22" fill="#0F766E" opacity="0.25" aria-hidden>
                  <path d="M0 22V11.7C0 4.9 4.2.8 11 0l1.3 3.2C7.6 4.5 5.6 6.9 5.4 10H12v12H0Zm16 0V11.7C16 4.9 20.2.8 27 0l1 3.2c-4.7 1.3-6.7 3.7-6.9 6.8H28v12H16Z" />
                </svg>
                <blockquote className="mt-4 flex-1 text-[15px] italic leading-relaxed text-inksoft">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-4">
                  <p className="text-sm font-semibold text-navy">{t.name}</p>
                  <p className="text-xs text-inksoft">{t.relation}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ================= CONTACT ================= */

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 pb-24 pt-4 md:pb-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="rounded-3xl bg-navy px-8 py-16 text-center text-white md:px-16 md:py-20">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold tracking-tight md:text-5xl">
              {contact.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-white/70">{contact.sub}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${site.email}`}
                className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-navy transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                {site.email}
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/25 px-7 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10"
              >
                LinkedIn
              </a>
              <a
                href={site.resumeUrl}
                className="rounded-full border border-white/25 px-7 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10"
              >
                Download Resume
              </a>
            </div>
            <p className="mt-8 font-mono text-xs text-white/50">{site.location}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
