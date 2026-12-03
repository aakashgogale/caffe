import { useEffect, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { cafe, navLinks } from '../data/content'
import { Logo } from './ui'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on Escape, and when the screen grows to desktop (e.g. rotation)
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(min-width: 1024px)')
    const onMq = (e) => e.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  // Over the hero photo (desktop, top of page) the right-hand controls turn light.
  const onPhoto = !scrolled && !open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-[env(safe-area-inset-left)] transition-all duration-300 ${
        scrolled || open
          ? 'bg-cream-100/90 shadow-[0_1px_0_rgba(59,36,22,0.08)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-4 sm:h-[72px] sm:gap-6">
        <div className="flex items-center gap-12 xl:gap-16">
          <Logo tone={onPhoto ? 'adaptive' : 'dark'} />
          <ul className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link, i) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`relative py-2 text-sm font-medium text-espresso-900 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-current after:transition-transform hover:text-caramel-500 ${
                    i === 0 ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`tel:${cafe.phoneTel}`}
            aria-label={`Call ${cafe.name}`}
            className={`grid h-10 w-10 place-items-center rounded-full border transition ${
              onPhoto
                ? 'border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
                : 'border-espresso-900/15 text-espresso-900 hover:bg-cream-200'
            }`}
          >
            <Phone className="h-4 w-4" />
          </a>
          <a
            href="#reserve"
            className={`hidden rounded-full px-5 py-2.5 text-sm font-semibold transition sm:inline-flex ${
              onPhoto
                ? 'bg-cream-50 text-espresso-900 hover:bg-white'
                : 'bg-espresso-800 text-cream-50 hover:bg-espresso-900'
            }`}
          >
            Reserve a Table
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`-mr-1.5 grid h-11 w-11 place-items-center rounded-full transition-colors lg:hidden ${
              onPhoto ? 'text-white hover:bg-white/10' : 'text-espresso-900 hover:bg-cream-200'
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 lg:hidden ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <ul className="container-page max-h-[calc(100dvh-4rem)] min-h-0 overflow-y-auto overscroll-contain">
          {navLinks.map((link) => (
            <li key={link.label} className="border-t border-espresso-900/10 first:border-t-0">
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3.5 text-base font-medium text-espresso-900"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pb-5 pt-2 sm:hidden">
            <a
              href="#reserve"
              onClick={() => setOpen(false)}
              className="block rounded-full bg-espresso-800 py-3 text-center text-sm font-semibold text-cream-50"
            >
              Reserve a Table
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
