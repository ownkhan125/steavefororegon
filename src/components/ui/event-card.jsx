'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'

import { motion } from 'motion/react'

import { cn } from '@/utils/cn'

/**
 * Premium event card.
 *
 * Visual cues:
 *  - Ticket-stub date badge (month over day, with an ember accent rule).
 *  - Animated 1px ember edge that draws across the top on hover.
 *  - Subtle lift + soft shadow grow on hover.
 *  - Mousemove-driven spotlight glow that follows the cursor over the image.
 *  - Image holds a long, eased ken-burns zoom; gradient overlay softens.
 *  - Meta row uses inline icon + value pairs (clock / pin / ticket) for
 *    faster scanning than the previous 3-column grid.
 *  - CTA chip: arrow rotates -45° and fills ember on hover.
 *
 * Variants:
 *  - "default"  — full body with meta row + CTA (used on /events).
 *  - "compact"  — wider aspect, minimal body (used in RelatedEvents).
 */
const EventCard = ({ event, variant = 'default', index }) => {
  const ref = useRef(null)

  // Track cursor position as CSS variables so the spotlight follows the
  // mouse without re-rendering React.
  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  const [month, day] = event.date.split(' ')
  const isCompact = variant === 'compact'

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 220, damping: 26 }}
      className="group relative h-full"
      style={{ '--mx': '50%', '--my': '0%' }}
    >
      <Link
        href={`/events/${event.slug}`}
        className={cn(
          'relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-canvas',
          'transition-[border-color,box-shadow] duration-500',
          'hover:border-ink/30 hover:shadow-[0_24px_60px_-22px_rgba(17,20,15,0.25)]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60',
        )}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-30 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-ember via-ember-bright to-ember transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
        />

        <div
          className={cn(
            'relative shrink-0 overflow-hidden',
            isCompact ? 'aspect-[5/3]' : 'aspect-[4/3]',
          )}
        >
          <Image
            src={event.image}
            alt={event.venue || event.where}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]"
          />

          <span
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/15 to-transparent transition-opacity duration-500 group-hover:opacity-70"
          />

          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(180px circle at var(--mx) var(--my), rgba(255,210,170,0.55), transparent 65%)',
            }}
          />

          <div className="absolute left-4 top-4 z-20 flex flex-col items-center rounded-2xl border border-line/70 bg-canvas/95 px-3.5 py-2 shadow-lg shadow-black/15 backdrop-blur">
            <span className="font-mono text-[9px] uppercase tracking-[0.32em] text-ember">
              {month}
            </span>
            <span className="mt-0.5 block h-px w-5 bg-ember/40" />
            <span className="mt-1 font-display text-2xl leading-none tracking-tight">{day}</span>
          </div>

          {typeof index === 'number' && (
            <span className="absolute right-4 top-4 z-20 font-mono text-[10px] uppercase tracking-[0.32em] text-canvas/85">
              {String(index + 1).padStart(2, '0')}
            </span>
          )}

          <div className="absolute inset-x-5 bottom-4 z-20 text-canvas">
            <span className="font-mono text-[9px] uppercase tracking-[0.32em] text-canvas/75">
              {event.where}
            </span>
            {!isCompact && event.venue && (
              <div className="mt-1 font-display text-base leading-tight text-canvas line-clamp-1">
                {event.venue}
              </div>
            )}
          </div>
        </div>

        <div
          className={cn(
            'relative flex flex-1 flex-col',
            isCompact ? 'p-5' : 'p-6 md:p-7',
          )}
        >
          <h3
            className={cn(
              'font-display leading-tight tracking-[-0.01em] transition-colors duration-300 group-hover:text-ink',
              // Reserve two lines so short and long titles produce the same
              // body height, keeping the grid row aligned.
              'line-clamp-2 min-h-[2lh]',
              isCompact ? 'text-lg md:text-xl' : 'text-xl md:text-2xl',
            )}
          >
            {event.title}
          </h3>

          {isCompact ? (
            <p className="mt-3 text-[12px] text-ink/60 leading-relaxed">
              {event.time} · {event.where}
            </p>
          ) : (
            <>
              <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-ink/70">
                <MetaItem
                  icon={<IconClock />}
                  label={`${event.time}${event.endTime ? ` – ${event.endTime}` : ''}`}
                />
                <MetaItem icon={<IconPin />} label={event.where} />
                <MetaItem icon={<IconTicket />} label="Free · RSVP" />
              </ul>

              <div className="mt-auto flex items-center justify-between border-t border-line pt-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-ink/55 transition-colors duration-300 group-hover:text-ember">
                  Reserve a seat
                </span>
                <span
                  aria-hidden
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink/60 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-rotate-45 group-hover:border-ember group-hover:bg-ember group-hover:text-canvas group-hover:shadow-[0_8px_20px_-8px_rgba(182,101,29,0.6)]"
                >
                  <svg viewBox="0 0 14 10" width="14" height="10" fill="none">
                    <path
                      d="M0 5h12M8 1l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </>
          )}
        </div>
      </Link>
    </motion.div>
  )
}

const MetaItem = ({ icon, label }) => (
  <li className="inline-flex items-center gap-1.5">
    <span aria-hidden className="text-ember/80">
      {icon}
    </span>
    <span>{label}</span>
  </li>
)

const IconClock = () => (
  <svg viewBox="0 0 14 14" width="12" height="12" fill="none">
    <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.2" />
    <path d="M7 3.5v3.7l2.4 1.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
)

const IconPin = () => (
  <svg viewBox="0 0 12 14" width="11" height="13" fill="none">
    <path
      d="M6 0.7a4.6 4.6 0 0 1 4.6 4.6c0 3.3-4.6 8.4-4.6 8.4S1.4 8.6 1.4 5.3A4.6 4.6 0 0 1 6 0.7z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <circle cx="6" cy="5.2" r="1.5" fill="currentColor" />
  </svg>
)

const IconTicket = () => (
  <svg viewBox="0 0 14 12" width="13" height="11" fill="none">
    <path
      d="M1 4a2 2 0 0 0 0 4v2.5h12V8a2 2 0 0 0 0-4V1.5H1V4z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path
      d="M6 2.5v1M6 5v1M6 7.5v1"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
)

export default EventCard
