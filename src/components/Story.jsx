import { cafe, storyImage } from '../data/content'
import { Eyebrow, PrimaryButton } from './ui'

const stats = [
  { value: `${cafe.rating}★`, label: 'Google rating' },
  { value: `${cafe.reviewCount}+`, label: 'Happy reviews' },
  { value: '₹200–400', label: 'Per person' },
]

export default function Story() {
  return (
    <section id="about" className="container-page scroll-mt-24 pt-16 lg:pt-20">
      <div className="grid overflow-hidden rounded-2xl lg:grid-cols-[2fr_3fr]">
        <div className="order-2 flex flex-col justify-center py-10 lg:order-1 lg:py-12 lg:pr-10">
          <Eyebrow>Our story</Eyebrow>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-espresso-900 sm:text-[38px]">
            More Than
            <br />
            Just a Cafe
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            <span className="font-hindi text-[15px] text-espresso-800">खासियत</span> means
            “speciality”, and that’s what we serve in every cup and on every plate. We’re a homegrown
            Vijay Nagar cafe where the owners still walk you through the menu themselves. From
            edible-cup cold coffee and matcha to Indori sandwiches, Chinese, pasta and crispy dosas,
            everything is made fresh.
          </p>

          <dl className="mt-7 flex max-w-sm divide-x divide-espresso-900/10">
            {stats.map((s) => (
              <div key={s.label} className="flex-1 px-4 first:pl-0 last:pr-0">
                <dt className="sr-only">{s.label}</dt>
                <dd className="whitespace-nowrap font-serif text-lg text-espresso-900 sm:text-2xl">{s.value}</dd>
                <dd className="mt-0.5 text-[11px] text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8">
            <PrimaryButton href="#visit">Plan Your Visit</PrimaryButton>
          </div>
        </div>

        <div className="relative order-1 h-72 overflow-hidden rounded-2xl sm:h-96 lg:order-2 lg:h-auto lg:min-h-[440px] lg:rounded-l-none">
          <img
            src={storyImage}
            alt="“Sip. Bite. Repeat.” wall art and green sofa seating at Khaasiyat Cafe"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[center_58%]"
          />
          <div className="absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-cream-100 to-transparent lg:block" />
          <div className="absolute inset-0 bg-espresso-950/5" />
        </div>
      </div>
    </section>
  )
}
