import { ArrowRight, Star } from 'lucide-react'

/**
 * tone: 'dark' (default) · 'light' (on dark backgrounds) ·
 *       'adaptive' (light on phones/tablets over the photo hero, dark on desktop)
 */
export function Logo({ light = false, tone = light ? 'light' : 'dark' }) {
  const styles = {
    dark: {
      badge: 'bg-espresso-800 text-cream-50',
      main: 'text-espresso-900',
      sub: 'text-muted',
    },
    light: {
      badge: 'bg-cream-100 text-espresso-900',
      main: 'text-cream-100',
      sub: 'text-cream-300/80',
    },
    adaptive: {
      badge: 'bg-cream-50 text-espresso-900 lg:bg-espresso-800 lg:text-cream-50',
      main: 'text-cream-50 lg:text-espresso-900',
      sub: 'text-cream-100/80 lg:text-muted',
    },
  }[tone]
  return (
    <a href="#home" className="flex items-center gap-2.5" aria-label="Khaasiyat Cafe home">
      <span
        className={`grid h-10 w-10 place-items-center rounded-full font-hindi text-xl leading-none transition-colors ${styles.badge}`}
        aria-hidden="true"
      >
        <span className="-mt-0.5">ख</span>
      </span>
      <span className="leading-none">
        <span className={`block font-sans text-[15px] font-bold tracking-[0.2em] transition-colors ${styles.main}`}>
          KHAASIYAT
        </span>
        <span className={`mt-1 flex items-center gap-1.5 text-[10px] font-medium tracking-[0.28em] transition-colors ${styles.sub}`}>
          CAFE <span className="h-0.5 w-0.5 rounded-full bg-current" />
          <span className="font-hindi text-xs tracking-normal">खासियत</span>
        </span>
      </span>
    </a>
  )
}

export function PrimaryButton({ children, href = '#', className = '', ...rest }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-3 rounded-full bg-espresso-800 px-6 py-3.5 text-sm font-semibold text-cream-50 shadow-lg shadow-espresso-900/15 transition hover:bg-espresso-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso-800 ${className}`}
      {...rest}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </a>
  )
}

export function TextLink({ children, href = '#', ...rest }) {
  return (
    <a
      href={href}
      className="group -my-2 inline-flex shrink-0 items-center gap-2 py-2 text-sm font-semibold text-espresso-900 transition hover:text-caramel-500"
      {...rest}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </a>
  )
}

export function Eyebrow({ children, className = '' }) {
  return (
    <p className={`text-[11px] font-semibold uppercase tracking-[0.18em] text-muted ${className}`}>
      {children}
    </p>
  )
}

export function SectionHeading({ eyebrow, title, action }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-2 font-serif text-3xl text-espresso-900 sm:text-[34px]">{title}</h2>
      </div>
      {action}
    </div>
  )
}

export function Stars({ className = 'h-3.5 w-3.5' }) {
  return (
    <span className="flex gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-gold text-gold`} />
      ))}
    </span>
  )
}

/* ---------- Brand icons (lucide no longer ships brand logos) ---------- */

export const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
)

export const WhatsAppIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.3 4.8 4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.9c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8.1 8.1 0 1 1 12 20.1Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.5-.7-2.3-1.5-.6-.5-1.1-1.2-1.3-1.6-.1-.2 0-.4.1-.5l.4-.4.3-.5v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.3s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3 2.4.9 2.9.8 3.4.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.5-.3Z" />
  </svg>
)
