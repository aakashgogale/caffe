import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cafe, reviewsUrl, reviewTags, testimonials } from '../data/content'
import { Eyebrow, Stars, TextLink } from './ui'

const avatarTones = ['bg-espresso-800', 'bg-caramel-500', 'bg-espresso-600']

function usePerView() {
  const get = () =>
    typeof window === 'undefined'
      ? 3
      : window.matchMedia('(min-width: 1024px)').matches
        ? 3
        : window.matchMedia('(min-width: 768px)').matches
          ? 2
          : 1
  const [perView, setPerView] = useState(get)
  useEffect(() => {
    const onResize = () => setPerView(get())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return perView
}

export default function Testimonials() {
  const perView = usePerView()
  const maxIndex = testimonials.length - perView
  const [index, setIndex] = useState(0)

  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex))
  }, [maxIndex])

  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1))
  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1))

  // Touch swipe: horizontal drag of 40px+ moves one card
  const touch = useRef(null)
  const onTouchStart = (e) => {
    const t = e.touches[0]
    touch.current = { x: t.clientX, y: t.clientY }
  }
  const onTouchEnd = (e) => {
    if (!touch.current) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touch.current.x
    const dy = t.clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : prev)()
  }

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="container-page scroll-mt-24 pt-16 lg:pt-20">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
        <div>
          <Eyebrow>What our guests say</Eyebrow>
          <h2 id="reviews-title" className="mt-2 font-serif text-3xl text-espresso-900 sm:text-[34px]">
            Loved by Indore
          </h2>
        </div>
        <div className="flex gap-2">
          {[
            { label: 'Previous reviews', onClick: prev, Icon: ChevronLeft },
            { label: 'Next reviews', onClick: next, Icon: ChevronRight },
          ].map(({ label, onClick, Icon }) => (
            <button
              key={label}
              type="button"
              onClick={onClick}
              aria-label={label}
              className="grid h-10 w-10 place-items-center rounded-full border border-espresso-900/15 bg-cream-50 text-espresso-900 transition hover:border-espresso-800 hover:bg-espresso-800 hover:text-cream-50"
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>
      </div>

      {/* Rating summary */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-espresso-900/7 bg-cream-50 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-4">
          <span className="font-serif text-4xl leading-none text-espresso-900">{cafe.rating}</span>
          <div>
            <Stars className="h-4 w-4" />
            <p className="mt-1 text-xs text-muted">Based on {cafe.reviewCount} Google reviews</p>
          </div>
        </div>
        <ul className="flex flex-wrap gap-2" aria-label="What guests mention most">
          {reviewTags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-cream-200 px-3 py-1 text-xs font-medium text-espresso-800"
            >
              {tag}
            </li>
          ))}
        </ul>
        <TextLink href={reviewsUrl} target="_blank" rel="noreferrer">
          Read all reviews
        </TextLink>
      </div>

      <div className="-mx-2.5 touch-pan-y overflow-hidden" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${(index * 100) / perView}%)` }}
        >
          {testimonials.map((t, i) => (
            <figure key={t.quote} className="w-full shrink-0 px-2.5 md:w-1/2 lg:w-1/3">
              <div className="flex h-full flex-col rounded-xl border border-espresso-900/7 bg-cream-50 p-6 sm:p-7">
                <div className="flex flex-1 gap-4">
                  <span aria-hidden="true" className="font-serif text-6xl leading-[0.8] text-cream-300">
                    “
                  </span>
                  <blockquote className="text-[15px] leading-relaxed text-espresso-900">
                    {t.quote}
                  </blockquote>
                </div>
                <figcaption className="mt-6 flex items-center gap-3 pl-1">
                  <span
                    aria-hidden="true"
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-semibold text-cream-50 ${
                      avatarTones[i % avatarTones.length]
                    }`}
                  >
                    {t.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-espresso-900">{t.name}</p>
                    <div className="mt-0.5 flex items-center gap-2">
                      <Stars />
                      <span className="text-[11px] text-muted">{t.meta}</span>
                    </div>
                  </div>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>

      {/* Position dots */}
      <div className="mt-5 flex justify-center gap-1.5" aria-hidden="true">
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all ${i === index ? 'w-6 bg-espresso-800' : 'w-1.5 bg-espresso-900/20'}`}
          />
        ))}
      </div>
    </section>
  )
}
