'use client'

import Image from 'next/image'
import Link from 'next/link'

import { motion } from 'motion/react'

import SplitText from '@/components/animations/split-text'

const easeOut = [0.16, 1, 0.3, 1];

export default function EventDetailHero({ event }) {
  return (
    <section className="relative isolate w-full overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16">
      <div className="grain absolute inset-0 -z-20" aria-hidden />

      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easeOut }}
          className="flex items-center gap-3"
        >
          <Link
            href="/events"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55 hover:text-ember transition-colors"
          >
            <svg viewBox="0 0 14 10" width="14" height="10" fill="none" className="rotate-180">
              <path d="M0 5h12M8 1l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            All events
          </Link>
          <span className="block h-3 w-px bg-line" />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ember">
            {event.date}
          </span>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-10 lg:gap-14">
          <div className="md:col-span-7">
            <h1 className="font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
              <SplitText text={event.title} splitBy="word" stagger={0.04} delay={0.15} duration={0.7} />
            </h1>

            <motion.dl
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.55, ease: easeOut }}
              className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-4 border-t border-line pt-7"
            >
              <Meta k="When" v={`${event.fullDate}`} sub={`${event.time} – ${event.endTime}`} />
              <Meta k="Where" v={event.venue} sub={event.address} />
              <Meta k="Cost" v="Free" sub="RSVP encouraged" />
            </motion.dl>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.55, ease: easeOut }}
              className="mt-8 max-w-2xl text-base md:text-[17px] leading-relaxed text-ink/75"
            >
              {event.summary}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7, ease: easeOut }}
            className="md:col-span-5"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-line bg-canvas-soft shadow-2xl shadow-black/15">
              <Image
                src={event.image}
                alt={event.venue}
                fill
                priority
                sizes="(min-width: 768px) 42vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-5 text-canvas">
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-canvas/75">
                  {event.where}
                </div>
                <div className="mt-1 font-display text-xl leading-tight">
                  {event.venue}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Meta({ k, v, sub }) {
  return (
    <div className="flex flex-col">
      <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/50">{k}</dt>
      <dd className="mt-2 font-display text-lg leading-snug text-ink">{v}</dd>
      {sub && <dd className="mt-1 text-[12px] text-ink/55 leading-relaxed">{sub}</dd>}
    </div>
  );
}
