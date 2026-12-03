import { Clock, MapPin, Navigation, Phone, Store } from 'lucide-react'
import { cafe, directionsUrl, mapsEmbedUrl } from '../data/content'
import { SectionHeading } from './ui'

function InfoRow({ icon: Icon, title, children }) {
  return (
    <div className="flex gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream-200 text-espresso-800">
        <Icon className="h-5 w-5" strokeWidth={1.75} />
      </span>
      <div>
        <h3 className="text-sm font-semibold text-espresso-900">{title}</h3>
        <div className="mt-1 text-[13px] leading-relaxed text-muted">{children}</div>
      </div>
    </div>
  )
}

export default function Visit() {
  return (
    <section id="visit" className="container-page scroll-mt-24 pt-16 lg:pt-20">
      <SectionHeading eyebrow="Visit us" title="Come Say Hello" />

      <div className="grid overflow-hidden rounded-2xl border border-espresso-900/7 bg-cream-50 lg:grid-cols-[2fr_3fr]">
        <div className="flex flex-col gap-6 p-6 sm:p-8 lg:p-10">
          <InfoRow icon={MapPin} title="Address">
            <address className="not-italic">
              {cafe.address.line1}
              <br />
              {cafe.address.line2}
              <br />
              {cafe.address.line3}
            </address>
            <span className="mt-1 block text-[11px] tracking-wide text-muted/80">
              Plus code: {cafe.address.plusCode}
            </span>
          </InfoRow>

          <InfoRow icon={Clock} title="Opening Hours">
            {cafe.hours}
          </InfoRow>

          <InfoRow icon={Phone} title="Call Us">
            <a href={`tel:${cafe.phoneTel}`} className="font-medium text-espresso-900 hover:text-caramel-500">
              {cafe.phoneDisplay}
            </a>
          </InfoRow>

          <InfoRow icon={Store} title="Services">
            <span className="flex flex-wrap gap-2 pt-1">
              {cafe.services.map((s) => (
                <span key={s} className="rounded-full bg-cream-200 px-3 py-1 text-xs font-medium text-espresso-800">
                  {s}
                </span>
              ))}
            </span>
          </InfoRow>

          <div className="mt-2 flex flex-wrap gap-3">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-espresso-800 px-5 py-3 text-sm font-semibold text-cream-50 transition hover:bg-espresso-900"
            >
              <Navigation className="h-4 w-4" />
              Get Directions
            </a>
            <a
              href={`tel:${cafe.phoneTel}`}
              className="inline-flex items-center gap-2 rounded-full border border-espresso-900/20 px-5 py-3 text-sm font-semibold text-espresso-900 transition hover:border-espresso-800 hover:bg-cream-200"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>
        </div>

        <div className="relative min-h-[320px] bg-cream-200 lg:min-h-[460px]">
          <iframe
            title={`Map showing ${cafe.name}, Vijay Nagar, Indore`}
            src={mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 grayscale-[30%] sepia-[15%]"
          />
        </div>
      </div>
    </section>
  )
}
