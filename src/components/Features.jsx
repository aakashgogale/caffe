import { ChefHat, IndianRupee, Smile, Sofa } from 'lucide-react'
import { features } from '../data/content'

const icons = { chef: ChefHat, rupee: IndianRupee, smile: Smile, sofa: Sofa }

// Divider lines per item: 2×2 grid (mobile/tablet) → 4 in a row (lg)
const dividers = ['', 'border-l', 'border-t lg:border-t-0 lg:border-l', 'border-t border-l lg:border-t-0']

export default function Features() {
  return (
    <section aria-label="Why Khaasiyat" className="container-page relative z-10 mt-8 lg:-mt-24">
      <div className="grid grid-cols-2 rounded-2xl border border-espresso-900/7 bg-cream-50/95 shadow-[0_20px_50px_-20px_rgba(59,36,22,0.18)] backdrop-blur lg:grid-cols-4">
        {features.map(({ icon, title, text }, i) => {
          const Icon = icons[icon]
          return (
            <div
              key={title}
              className={`flex flex-col items-center border-espresso-900/8 px-3 py-7 text-center sm:px-6 sm:py-8 ${dividers[i]}`}
            >
              <span className="grid h-12 w-12 place-items-center sm:h-14 sm:w-14 rounded-full bg-cream-200 text-espresso-800">
                <Icon className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <h3 className="mt-4 text-sm font-semibold sm:mt-5 sm:text-[15px] text-espresso-900">{title}</h3>
              <p className="mt-2 max-w-52 text-xs sm:text-[13px] leading-relaxed text-muted">{text}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
