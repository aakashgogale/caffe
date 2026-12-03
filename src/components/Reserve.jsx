import { useState } from 'react'
import { CalendarDays } from 'lucide-react'
import { cafe } from '../data/content'
import { WhatsAppIcon } from './ui'

// Local date as YYYY-MM-DD (toISOString would use UTC and be a day off after midnight IST)
const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const fieldClass =
  // text-base (16px) stops iPhone Safari from zooming in when a field is tapped
  'block h-12 w-full min-w-0 rounded-lg border border-transparent bg-cream-50 px-4 text-base text-espresso-900 placeholder:text-muted/70 focus:border-caramel-400 focus:outline-none focus:ring-2 focus:ring-caramel-400/30'

export default function Reserve() {
  const [form, setForm] = useState({ name: '', guests: '2', date: today(), time: '19:30' })
  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    const date = new Date(`${form.date}T00:00`).toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    })
    const message =
      `Hi ${cafe.name}! I'd like to reserve a table.\n` +
      `Name: ${form.name}\nGuests: ${form.guests}\nDate: ${date}\nTime: ${form.time}`
    window.open(`https://wa.me/${cafe.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener')
  }

  return (
    <section id="reserve" aria-labelledby="reserve-title" className="container-page relative z-10 scroll-mt-24 pt-16 lg:pt-20">
      <div className="relative overflow-hidden rounded-2xl bg-espresso-800 px-5 py-7 sm:px-10 sm:py-10 lg:px-12">
        <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-caramel-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 right-10 h-64 w-64 rounded-full bg-caramel-400/10 blur-3xl" />

        <div className="relative grid gap-8 xl:grid-cols-[1fr_1.4fr] xl:items-center">
          <div className="flex items-start gap-4 sm:gap-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border sm:h-16 sm:w-16 border-cream-100/25 bg-cream-100/5 text-cream-100">
              <CalendarDays className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.5} />
            </span>
            <div>
              <h2 id="reserve-title" className="font-serif text-2xl text-cream-50 sm:text-[28px]">
                Reserve Your Table
              </h2>
              <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-cream-200/75">
                Birthday, date night or a hangout with friends? Book in seconds on WhatsApp, or
                call us at{' '}
                <a href={`tel:${cafe.phoneTel}`} className="font-semibold text-cream-50 underline-offset-2 hover:underline">
                  {cafe.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>

          <form onSubmit={onSubmit} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <label className="col-span-2">
              <span className="sr-only">Your name</span>
              <input
                required
                value={form.name}
                onChange={update('name')}
                placeholder="Your name"
                autoComplete="name"
                className={fieldClass}
              />
            </label>
            <label className="col-span-2">
              <span className="sr-only">Number of guests</span>
              <select value={form.guests} onChange={update('guests')} className={fieldClass}>
                {['1', '2', '3', '4', '5', '6', '7', '8', '10+'].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === '1' ? 'guest' : 'guests'}
                  </option>
                ))}
              </select>
            </label>
            <label className="col-span-2 min-[400px]:col-span-1">
              <span className="sr-only">Date</span>
              <input type="date" required min={today()} value={form.date} onChange={update('date')} className={fieldClass} />
            </label>
            <label className="col-span-2 min-[400px]:col-span-1">
              <span className="sr-only">Time</span>
              <input type="time" required value={form.time} onChange={update('time')} className={fieldClass} />
            </label>
            <button
              type="submit"
              className="col-span-2 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-caramel-500 px-6 text-base font-semibold sm:text-sm text-white transition hover:bg-caramel-400"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Book on WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
