import { useEffect, useState } from 'react'
import { ArrowRight, CalendarDays, Check, MapPin, Star } from 'lucide-react'
import { cafe, heroImage, heroSlides, reviewsUrl } from '../data/content'
import { Eyebrow, PrimaryButton, Stars } from './ui'

const SLIDE_MS = 5000

/* ------------------------------------------------------------------ */
/* Phones & tablets: full-screen photo slideshow with text on top      */
/* ------------------------------------------------------------------ */
function MobileHero() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    // No auto-advance for people who prefer reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setActive((i) => (i + 1) % heroSlides.length), SLIDE_MS)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="relative isolate flex h-svh max-h-225 min-h-150 flex-col justify-end overflow-hidden rounded-b-[28px] bg-espresso-950 lg:hidden">
      {/* Slides: fill the top ~2/3 so the dish/room stays visible above the text */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[68%] overflow-hidden">
      {heroSlides.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={i === active ? slide.caption : ''}
          aria-hidden={i !== active}
          // First slide loads immediately; the rest preload quietly so each is ready on its turn
          loading="eager"
          decoding="async"
          fetchPriority={i === 0 ? 'high' : 'low'}
          style={{ objectPosition: slide.position }}
          className={`absolute inset-0 h-full w-full animate-kenburns object-cover transition-opacity duration-[1200ms] ease-in-out ${
            i === active ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
        <div className="absolute inset-0 bg-espresso-950/15" />
        {/* photo melts into the dark text area */}
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-espresso-950 via-espresso-950/60 to-transparent" />
      </div>

      {/* Navbar readability */}
      <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-espresso-950/70 to-transparent" />

      <div className="container-page pb-8 pt-28 sm:pb-12">
        <div className="max-w-xl">
          {/* Location + rating pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-cream-50 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5" />
              Vijay Nagar, Indore
            </span>
            <a
              href={reviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-cream-50 backdrop-blur-md"
              aria-label={`Rated ${cafe.rating} out of 5 from ${cafe.reviewCount} Google reviews`}
            >
              <Star className="h-3.5 w-3.5 fill-gold text-gold" />
              {cafe.rating}
              <span className="font-medium text-cream-100/75">· {cafe.reviewCount}+ reviews</span>
            </a>
          </div>

          <h1 className="mt-5 font-serif text-[clamp(2.4rem,11.5vw,4rem)] leading-[1.02] tracking-[-0.01em] text-cream-50">
            Great Taste,
            <br />
            <span className="text-caramel-400">Khaas</span> Moments
          </h1>

          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-cream-100/85">
            Fresh food, edible-cup cold coffee and a cozy vibe at prices that feel just right. Every
            dish has its own <span className="font-hindi text-base text-cream-50">खासियत</span>.
          </p>

          <div className="mt-7 grid grid-cols-[1fr_auto] gap-3 min-[360px]:flex min-[360px]:flex-wrap">
            <a
              href="#menu"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cream-50 px-6 text-sm font-semibold text-espresso-900 shadow-lg shadow-black/20 transition active:scale-[0.98]"
            >
              Explore Our Menu
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#reserve"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 text-sm font-semibold text-cream-50 backdrop-blur-md transition active:scale-[0.98]"
              aria-label="Reserve a table"
            >
              <CalendarDays className="h-4 w-4" />
              <span className="hidden min-[360px]:inline">Reserve</span>
            </a>
          </div>

          {/* Services + slideshow position */}
          <div className="mt-7 flex items-end justify-between gap-4 border-t border-white/15 pt-5">
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium text-cream-100/85">
              {cafe.services.map((s) => (
                <li key={s} className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-caramel-400" strokeWidth={2.5} />
                  {s}
                </li>
              ))}
            </ul>
            <div className="shrink-0 text-right">
              <p className="mb-2 text-[11px] font-medium text-cream-100/70" aria-live="polite">
                {heroSlides[active].caption}
              </p>
              <div className="flex justify-end gap-1.5">
                {heroSlides.map((slide, i) => (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Show photo: ${slide.caption}`}
                    className="-m-2 p-2"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        i === active ? 'w-5 bg-cream-50' : 'w-1.5 bg-cream-50/40'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Desktop: text on cream with the photo fading in from the right      */
/* ------------------------------------------------------------------ */
function DesktopHero() {
  return (
    <div className="relative hidden overflow-hidden lg:block">
      <div
        className="absolute inset-y-0 right-0 w-[52%] xl:w-[58%] 2xl:w-[54%] min-[1700px]:w-1/2"
        aria-hidden="true"
      >
        <img src={heroImage} alt="" className="h-full w-full object-cover object-center" fetchPriority="high" />
        <div className="absolute inset-0 bg-espresso-950/10" />
        <div className="absolute inset-y-0 left-0 w-[42%] bg-gradient-to-r from-cream-100 via-cream-100/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream-100 via-cream-100/50 to-transparent" />
      </div>

      <div className="container-page relative">
        <div className="flex min-h-[680px] max-w-[30rem] flex-col justify-center pb-36 pt-28 xl:min-h-[720px] xl:max-w-xl">
          <Eyebrow>Vijay Nagar, Indore · Cafe &amp; Kitchen</Eyebrow>

          <h1 className="mt-5 font-serif text-[58px] leading-[1.05] tracking-[-0.01em] text-espresso-900 xl:text-[74px]">
            Great Taste,
            <br />
            Khaas Moments
          </h1>

          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
            Fresh food, our signature edible cold coffee and a cozy vibe, all at prices that feel
            just right. Every dish has its own{' '}
            <span className="font-hindi text-base text-espresso-800">खासियत</span>.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <PrimaryButton href="#menu">Explore Our Menu</PrimaryButton>
            <a href="#reserve" className="group inline-flex items-center gap-3 text-sm font-semibold text-espresso-900">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-espresso-900/25 transition group-hover:border-espresso-800 group-hover:bg-espresso-800 group-hover:text-cream-50">
                <CalendarDays className="h-4 w-4" />
              </span>
              Reserve a Table
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a
              href={reviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3"
              aria-label={`Rated ${cafe.rating} out of 5 from ${cafe.reviewCount} Google reviews`}
            >
              <span className="font-serif text-4xl leading-none text-espresso-900">{cafe.rating}</span>
              <span className="leading-tight">
                <Stars />
                <span className="mt-1 block text-xs text-muted transition group-hover:text-espresso-900">
                  {cafe.reviewCount}+ Google reviews
                </span>
              </span>
            </a>
            <span className="h-9 w-px bg-espresso-900/15" />
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-espresso-900">
              {cafe.services.map((s) => (
                <li key={s} className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-caramel-500" strokeWidth={2.5} />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative">
      <MobileHero />
      <DesktopHero />
    </section>
  )
}
