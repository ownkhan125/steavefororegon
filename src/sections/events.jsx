'use client'

import Image from 'next/image'
import Link from 'next/link'

import { motion } from 'motion/react'

import SectionFrame from '@/components/animations/section-frame'
import SplitText from '@/components/animations/split-text'
import Button from '@/components/ui/button'
import { events } from '@/lib/content'
import { fadeInUp } from '@/animations/variants'

export default function Events() {
  return (
    <SectionFrame
      id="events"
      eyebrow="06 / On the trail"
      className="py-24 md:py-32 lg:py-40"
      innerClassName="mx-auto max-w-[1400px]"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-end">
        <motion.div variants={fadeInUp} className="md:col-span-8">
          <span className="inline-flex items-center gap-3">
            <span className="block h-px w-10 bg-ember" />
            <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
              Campaign trail
            </span>
          </span>
          <h2 className="mt-6 font-display text-[clamp(2rem,5vw,3.75rem)] leading-[1.1] tracking-[-0.015em]">
            <SplitText
              text="Come find Steave in your county."
              splitBy="word"
              stagger={0.04}
              duration={0.7}
            />
          </h2>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="md:col-span-4 md:justify-self-end"
        >
          <Button href="/events" variant="ghost" arrow>
            All events
          </Button>
        </motion.div>
      </div>

      <ul className="mt-14 md:mt-20 border-t border-line">
        {events.slice(0, 5).map((e, i) => (
          <EventRow key={e.slug} event={e} />
        ))}
      </ul>
    </SectionFrame>
  );
}

function EventRow({ event }) {
  const { slug, date, title, where, time, image } = event;
  return (
    <motion.li
      variants={fadeInUp}
      whileHover="hover"
      className="group relative border-b border-line"
    >
      <Link
        href={`/events/${slug}`}
        className="grid grid-cols-12 gap-3 md:gap-6 items-start md:items-center py-6 md:py-7"
      >
        {/* Hover image preview, desktop only — floats to the side */}
        <motion.div
          aria-hidden
          variants={{
            hover: { opacity: 1, scale: 1, rotate: -4 },
          }}
          initial={{ opacity: 0, scale: 0.9, rotate: -8 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute right-12 top-1/2 hidden lg:block w-32 h-40 -translate-y-1/2 z-10 origin-bottom-left"
        >
          <div className="relative h-full w-full overflow-hidden rounded-md border border-ink/20 shadow-xl bg-canvas-soft">
            <Image src={image} alt="" fill sizes="128px" className="object-cover" />
          </div>
        </motion.div>

        {/* Mobile/tablet thumbnail */}
        <div className="col-span-2 lg:hidden">
          <div className="relative aspect-square w-full overflow-hidden rounded-md border border-line bg-canvas-soft">
            <Image src={image} alt="" fill sizes="96px" className="object-cover" />
          </div>
        </div>

        <div className="col-span-2 lg:col-span-2 lg:col-start-1">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-ink/55">
            {date}
          </span>
        </div>

        <div className="col-span-8 lg:col-span-6">
          <h3 className="font-display text-xl md:text-2xl lg:text-3xl leading-tight text-ink">
            {title}
          </h3>
        </div>

        <div className="col-span-6 col-start-3 lg:col-span-2 lg:col-start-9 text-sm text-ink/70">
          {where}
        </div>

        <div className="col-span-6 lg:col-span-1 text-sm text-ink/70 md:text-right">
          {time}
        </div>

        <div className="hidden lg:flex col-span-1 justify-end">
          <motion.span
            aria-hidden
            variants={{
              hover: { x: 6, color: "#B6651D" },
            }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-ink/40"
          >
            <svg viewBox="0 0 14 10" width="18" height="14" fill="none">
              <path
                d="M0 5h12M8 1l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.span>
        </div>
      </Link>
    </motion.li>
  );
}
