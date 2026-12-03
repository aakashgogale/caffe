import { cafe, gallery } from '../data/content'
import { InstagramIcon, SectionHeading, TextLink } from './ui'

export default function Gallery() {
  return (
    <section id="gallery" className="container-page scroll-mt-24 pt-16 lg:pt-20">
      <SectionHeading
        eyebrow="Food, friends & good vibes"
        title="The Khaasiyat Vibe"
        action={
          <TextLink href={cafe.instagram} target="_blank" rel="noreferrer">
            Follow us on Instagram
          </TextLink>
        }
      />

      {/* Bento grid: 2 columns on mobile, 4 on desktop; wide photos span 2 */}
      <div className="grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[260px] sm:gap-4 lg:auto-rows-[300px] lg:grid-cols-4">
        {gallery.map((photo) => (
          <figure
            key={photo.src}
            className={`group relative overflow-hidden rounded-xl bg-cream-200 ${photo.wide ? 'col-span-2' : ''}`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              style={photo.position ? { objectPosition: photo.position } : undefined}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-espresso-950/80 via-espresso-950/30 to-transparent p-4 pt-12 text-[13px] font-medium leading-snug text-cream-50 opacity-0 transition duration-300 group-hover:opacity-100">
              <span>{photo.alt}</span>
              <InstagramIcon className="h-4 w-4 shrink-0" />
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
