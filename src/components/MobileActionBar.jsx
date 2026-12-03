import { useEffect, useState } from 'react'
import { CalendarDays, Navigation, Phone } from 'lucide-react'
import { cafe, directionsUrl } from '../data/content'

// Sticky quick actions for phones & tablets — appears once the hero is scrolled past.
export default function MobileActionBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const item =
    'flex flex-1 flex-col items-center justify-center gap-1 rounded-full py-2.5 text-[11px] font-semibold tracking-wide transition active:scale-95'

  return (
    // Floating, fully rounded dock that sits above the phone's home bar
    <nav
      aria-label="Quick actions"
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-40 px-[max(0.75rem,env(safe-area-inset-left))] pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-all duration-300 lg:hidden ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-[140%] opacity-0'
      }`}
    >
      <div className="pointer-events-auto mx-auto flex max-w-md items-stretch gap-1 rounded-full border border-espresso-900/10 bg-cream-50/90 p-1.5 shadow-[0_12px_32px_-8px_rgba(44,28,18,0.35)] ring-1 ring-white/60 backdrop-blur-xl">
        <a href={`tel:${cafe.phoneTel}`} className={`${item} text-espresso-900 hover:bg-cream-200`}>
          <Phone className="h-5 w-5" />
          Call
        </a>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noreferrer"
          className={`${item} text-espresso-900 hover:bg-cream-200`}
        >
          <Navigation className="h-5 w-5" />
          Directions
        </a>
        <a href="#reserve" className={`${item} bg-espresso-800 text-cream-50 shadow-md shadow-espresso-900/30`}>
          <CalendarDays className="h-5 w-5" />
          Book Table
        </a>
      </div>
    </nav>
  )
}
