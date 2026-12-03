import { cafe, favorites } from '../data/content'
import { SectionHeading, TextLink, WhatsAppIcon } from './ui'

const orderLink = (item) =>
  `https://wa.me/${cafe.whatsapp}?text=${encodeURIComponent(
    `Hi ${cafe.name}! I'd like to order: ${item.name}`,
  )}`

function ProductCard({ item }) {
  return (
    <article className="group flex w-[72%] shrink-0 snap-start flex-col overflow-hidden rounded-xl min-[480px]:w-[46%] md:w-[31%] lg:w-auto border border-espresso-900/7 bg-cream-50 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(59,36,22,0.25)]">
      <div className="relative aspect-[5/4] overflow-hidden bg-cream-200">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {item.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-cream-50/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-espresso-800 shadow-sm">
            {item.tag}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-[15px] font-semibold leading-snug text-espresso-900">{item.name}</h3>
        <p className="mt-1.5 text-[13px] leading-snug text-muted">{item.description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
          {item.price ? (
            <span className="font-bold text-espresso-900">₹{item.price}</span>
          ) : (
            <span className="text-xs font-medium text-muted">Ask in cafe</span>
          )}
          <a
            href={orderLink(item)}
            target="_blank"
            rel="noreferrer"
            aria-label={`Order ${item.name} on WhatsApp`}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-espresso-800 pl-3 pr-3.5 text-xs font-semibold lg:h-8 text-cream-50 transition hover:bg-espresso-900 active:scale-95"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            Order
          </a>
        </div>
      </div>
    </article>
  )
}

export default function Favorites() {
  return (
    <section id="favorites" className="container-page scroll-mt-24 pt-16 lg:pt-20">
      <SectionHeading
        eyebrow="Khaasiyat specials"
        title="Customer Favorites"
        action={
          <TextLink href="#menu">View Full Menu</TextLink>
        }
      />
      {/* Swipeable row on phones & tablets, 5-column grid on desktop */}
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
        {favorites.map((item) => (
          <ProductCard key={item.name} item={item} />
        ))}
      </div>
      <p className="mt-3 flex items-center justify-center gap-2 text-xs text-muted lg:hidden" aria-hidden="true">
        Swipe for more <span className="animate-pulse">→</span>
      </p>
    </section>
  )
}
