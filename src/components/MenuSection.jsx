import { useEffect, useRef, useState } from 'react'
import { Coffee, CookingPot, Hamburger, Leaf, Phone, Sandwich, Soup, Wheat } from 'lucide-react'
import { cafe, menu } from '../data/content'
import { Eyebrow, WhatsAppIcon } from './ui'

// Static class names per accent (kept literal so Tailwind can see them)
const accents = {
  maroon: {
    text: 'text-maroon',
    bg: 'bg-maroon',
    border: 'border-maroon',
    soft: 'bg-maroon-soft',
  },
  navy: {
    text: 'text-navy',
    bg: 'bg-navy',
    border: 'border-navy',
    soft: 'bg-navy-soft',
  },
  olive: {
    text: 'text-olive',
    bg: 'bg-olive',
    border: 'border-olive',
    soft: 'bg-olive-soft',
  },
}

const icons = {
  coffee: Coffee,
  matcha: Leaf,
  sandwich: Sandwich,
  burger: Hamburger,
  chinese: Soup,
  pasta: Wheat,
  'south-indian': CookingPot,
}

function MenuItem({ item, accent }) {
  return (
    <li className="flex break-inside-avoid items-baseline gap-2 py-1.5">
      <span className="font-typewriter text-[15px] font-bold text-espresso-900">
        {item.name}
        {item.special && (
          <span
            className={`ml-1.5 inline-block -translate-y-px rounded-full px-1.5 py-px align-middle font-sans text-[9px] font-bold uppercase tracking-wider ${accent.soft} ${accent.text}`}
            title="Khaasiyat special"
          >
            ★ Special
          </span>
        )}
      </span>
      <span aria-hidden="true" className="min-w-4 flex-1 -translate-y-1 border-b-2 border-dotted border-espresso-900/15" />
      <span className="font-typewriter text-[15px] font-bold tabular-nums text-espresso-900">
        ₹{item.price}
      </span>
    </li>
  )
}

export default function MenuSection() {
  // Optional deep link, e.g. /?menu=chinese#menu
  const [activeId, setActiveId] = useState(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('menu')
    return menu.some((c) => c.id === fromUrl) ? fromUrl : menu[0].id
  })
  const tabRefs = useRef({})
  const tabListRef = useRef(null)

  // Keep the selected tab visible in the horizontally scrolling tab bar (mobile)
  useEffect(() => {
    const list = tabListRef.current
    const tab = tabRefs.current[activeId]
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return
    list.scrollTo({ left: tab.offsetLeft - list.offsetLeft - 16, behavior: 'smooth' })
  }, [activeId])
  const active = menu.find((c) => c.id === activeId)
  const accent = accents[active.accent]
  const twoColumns = active.groups.length > 1

  const onKeyDown = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const i = menu.findIndex((c) => c.id === activeId)
    const next = menu[(i + (e.key === 'ArrowRight' ? 1 : -1) + menu.length) % menu.length]
    setActiveId(next.id)
    tabRefs.current[next.id]?.focus()
  }

  const orderHref = `https://wa.me/${cafe.whatsapp}?text=${encodeURIComponent(
    `Hi ${cafe.name}! I'd like to order from your ${active.name} menu:`,
  )}`

  return (
    <section id="menu" aria-labelledby="menu-title" className="container-page scroll-mt-24 pt-16 lg:pt-20">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>
            Our menu · <span className="font-hindi text-xs normal-case tracking-normal">हमारा मेन्यू</span>
          </Eyebrow>
          <h2 id="menu-title" className="mt-2 font-serif text-3xl text-espresso-900 sm:text-[34px]">
            Something for Every Craving
          </h2>
        </div>
        <p className="text-sm text-muted">
          From <span className="font-semibold text-espresso-900">₹40</span> idli to sizzlers. Something
          for every budget.
        </p>
      </div>

      {/* Category tabs */}
      <div
        ref={tabListRef}
        role="tablist"
        aria-label="Menu categories"
        onKeyDown={onKeyDown}
        className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {menu.map((cat) => {
          const Icon = icons[cat.id] ?? Coffee
          const selected = cat.id === activeId
          const a = accents[cat.accent]
          return (
            <button
              key={cat.id}
              ref={(el) => (tabRefs.current[cat.id] = el)}
              role="tab"
              id={`tab-${cat.id}`}
              aria-selected={selected}
              aria-controls={`panel-${cat.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(cat.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
                selected
                  ? `${a.bg} border-transparent text-white shadow-md`
                  : 'border-espresso-900/10 bg-cream-50 text-espresso-900 hover:border-espresso-900/25 hover:bg-white'
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={2} />
              {cat.name}
            </button>
          )
        })}
      </div>

      {/* Active category panel */}
      <div
        key={active.id}
        role="tabpanel"
        id={`panel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
        className="mt-6 grid animate-fade-up gap-6 lg:grid-cols-[1.6fr_1fr]"
      >
        {/* Mobile banner */}
        <div className="relative h-44 overflow-hidden rounded-3xl lg:hidden">
          <img src={active.image}
            style={active.imagePosition ? { objectPosition: active.imagePosition } : undefined} alt={active.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso-950/80 via-espresso-950/40 to-transparent" />
          <div className="absolute inset-y-0 left-0 flex flex-col justify-center px-6">
            <p className="font-hindi text-4xl leading-tight text-cream-50">{active.hindi}</p>
            <p className="mt-1 max-w-[14rem] text-xs text-cream-100/85">{active.tagline}</p>
          </div>
        </div>

        {/* Menu card */}
        <div className={`rounded-[28px] border-[3px] bg-menu-cream p-6 sm:p-8 ${accent.border}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className={`font-sans text-3xl font-bold uppercase tracking-tight sm:text-4xl ${accent.text}`}>
              {active.name}
            </h3>
            <p className="hidden text-sm italic text-muted sm:block lg:hidden xl:block">{active.tagline}</p>
          </div>

          <div className={`mt-6 grid gap-x-10 gap-y-7 ${twoColumns ? 'md:grid-cols-2' : ''}`}>
            {active.groups.map((group) => (
              <div key={group.title}>
                {(twoColumns || group.title !== active.name) && (
                  <h4 className={`mb-2 text-xs font-bold uppercase tracking-[0.18em] ${accent.text}`}>
                    {group.title}
                  </h4>
                )}
                {group.note && (
                  <p className="-mt-1 mb-2 text-xs italic text-muted">{group.note}</p>
                )}
                <ul className={!twoColumns && group.items.length > 6 ? 'md:columns-2 md:gap-x-10' : ''}>
                  {group.items.map((item) => (
                    <MenuItem key={item.name} item={item} accent={accent} />
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-espresso-900/10 pt-6">
            <a
              href={orderHref}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 ${accent.bg}`}
            >
              <WhatsAppIcon className="h-4 w-4" />
              Order on WhatsApp
            </a>
            <a
              href={`tel:${cafe.phoneTel}`}
              className="inline-flex items-center gap-2 rounded-full border border-espresso-900/20 px-5 py-2.5 text-sm font-semibold text-espresso-900 transition hover:bg-cream-200"
            >
              <Phone className="h-4 w-4" />
              Call to Order
            </a>
            <span className="text-xs text-muted sm:ml-auto">Prices in ₹ · ★ Khaasiyat specials</span>
          </div>
        </div>

        {/* Oval art panel, like the menu card's right page */}
        <div
          className={`relative hidden min-h-[480px] flex-col items-center overflow-hidden rounded-[999px] border-[3px] bg-menu-cream lg:flex ${accent.border}`}
        >
          <p className={`mt-16 px-6 text-center font-hindi text-5xl leading-tight ${accent.text}`}>
            {active.hindi}
          </p>
          <p className="mt-2 max-w-[15rem] px-6 text-center text-sm text-muted">{active.tagline}</p>
          <div className="relative mt-8 w-full flex-1">
            <img
              src={active.image}
            style={active.imagePosition ? { objectPosition: active.imagePosition } : undefined}
              alt={active.name}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-menu-cream to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
