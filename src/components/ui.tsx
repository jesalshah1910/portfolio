import { useEffect, useState, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { site } from '../data/site'

/* ---------- Scroll progress bar ---------- */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-teal"
      style={{ scaleX }}
      aria-hidden
    />
  )
}

/* ---------- Section reveal ---------- */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.65, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* ---------- Section heading ---------- */
export function SectionHeading({
  kicker,
  title,
  sub,
}: {
  kicker: string
  title: string
  sub?: string
}) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-teal">
        {kicker}
      </p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-navy md:text-5xl">
        {title}
      </h2>
      {sub && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-inksoft">{sub}</p>}
    </Reveal>
  )
}

/* ---------- Floating navigation ---------- */
const links = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Process', href: '/#process' },
  { label: 'AI', href: '/#ai' },
  { label: 'Journey', href: '/#journey' },
  { label: 'Contact', href: '/#contact' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4">
      <nav
        className={`flex w-full max-w-5xl items-center justify-between rounded-full border px-5 py-2.5 transition-all duration-300 ${
          scrolled
            ? 'border-line bg-white/85 shadow-[0_8px_30px_rgba(30,58,95,0.08)] backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <Link to="/" className="font-display text-lg font-semibold tracking-tight text-navy">
          Jesal Shah
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.href}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-inksoft transition-colors hover:bg-navy/5 hover:text-navy"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={`mailto:${site.email}`}
            className="ml-2 rounded-full bg-navy px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-action"
          >
            Get in touch
          </a>
        </div>

        <button
          className="rounded-full p-2 text-navy md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
            {open ? (
              <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
            ) : (
              <path d="M3 6h14M3 10h14M3 14h14" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="absolute inset-x-4 top-[68px] rounded-2xl border border-line bg-white p-3 shadow-xl md:hidden">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm font-medium text-ink hover:bg-paper"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}

/* ---------- Footer ---------- */
export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-inksoft md:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name} · Product Manager, Enterprise AI
        </p>
        <div className="flex gap-6">
          <a className="transition-colors hover:text-navy" href={`mailto:${site.email}`}>
            Email
          </a>
          <a className="transition-colors hover:text-navy" href={site.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="transition-colors hover:text-navy" href={site.resumeUrl}>
            Resume
          </a>
        </div>
      </div>
    </footer>
  )
}

/* ---------- Scroll to top / hash on route change ---------- */
export function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    // file:// standalone build: "#work" is parsed as the route path "/work" —
    // if an element with that id exists on the page, treat it as an anchor.
    const anchor = document.getElementById(pathname.replace(/^\//, ''))
    if (anchor) {
      anchor.scrollIntoView({ behavior: 'smooth' })
      return
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])
  return null
}
