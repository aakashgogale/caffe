import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { cafe, directionsUrl, footerLinks } from '../data/content'
import { InstagramIcon, Logo, WhatsAppIcon } from './ui'

const socials = [
  { label: 'Instagram', Icon: InstagramIcon, href: cafe.instagram },
  { label: 'WhatsApp', Icon: WhatsAppIcon, href: `https://wa.me/${cafe.whatsapp}` },
]

export default function Footer() {
  return (
    <footer id="contact" className="mt-16 bg-espresso-950 text-cream-200/70 lg:mt-20">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 sm:py-14 lg:grid-cols-[1.4fr_0.9fr_1.4fr_1.1fr] lg:gap-10">
        <div>
          <Logo light />
          <p className="mt-5 max-w-64 text-[13px] leading-relaxed">
            Fresh food, edible cold coffee and good vibes in the heart of Vijay Nagar, Indore. Har
            bite mein kuch khaas.
          </p>
          <div className="mt-6 flex gap-2.5">
            {socials.map(({ label, Icon, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-full border border-cream-100/25 text-cream-100 transition hover:border-caramel-400 hover:bg-caramel-500"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-cream-50">Quick Links</h3>
          <ul className="mt-4 text-[13px]">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="inline-block py-1.5 transition hover:text-cream-50">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-cream-50">Contact</h3>
          <ul className="mt-5 space-y-3.5 text-[13px]">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cream-100" strokeWidth={1.75} />
              <span>
                {cafe.address.line1} {cafe.address.line2}
                <br />
                {cafe.address.line3}
              </span>
            </li>
            <li>
              <a href={`tel:${cafe.phoneTel}`} className="flex items-center gap-3 transition hover:text-cream-50">
                <Phone className="h-4 w-4 shrink-0 text-cream-100" strokeWidth={1.75} />
                {cafe.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="h-4 w-4 shrink-0 text-cream-100" strokeWidth={1.75} />
              {cafe.hours}
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-cream-50">Order &amp; Visit</h3>
          <p className="mt-5 text-[13px] leading-relaxed">
            {cafe.services.join(' · ')}
            <br />
            {cafe.priceRange}
          </p>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-cream-50 px-5 py-2.5 text-sm font-semibold text-espresso-900 transition hover:bg-white"
          >
            <Navigation className="h-4 w-4" />
            Get Directions
          </a>
        </div>
      </div>

      <div className="border-t border-cream-100/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 pt-6 pb-[calc(7rem+env(safe-area-inset-bottom))] text-center text-xs sm:flex-row sm:text-left lg:pb-6">
          <p>
            © {new Date().getFullYear()} {cafe.name} ·{' '}
            <span className="font-hindi text-[13px]">{cafe.nameHindi}</span>. All rights reserved.
          </p>
          <p>Made with love in Indore.</p>
        </div>
      </div>
    </footer>
  )
}
