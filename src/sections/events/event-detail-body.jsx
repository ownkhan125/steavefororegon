"use client";

import { motion } from "motion/react";
import SectionFrame from "@/components/animations/section-frame";
import RsvpForm from "@/components/forms/rsvp-form";
import { fadeInUp } from "@/animations/variants";

export default function EventDetailBody({ event }) {
  return (
    <SectionFrame
      eyebrow="01 / Details"
      className="py-20 md:py-28"
      innerClassName="mx-auto max-w-[1400px]"
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-10 lg:gap-14">
        {/* Left: schedule and what-to-expect */}
        <div className="md:col-span-7">
          <motion.div variants={fadeInUp}>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55">
              Schedule
            </span>
            <h2 className="mt-3 font-display text-3xl md:text-4xl leading-tight tracking-[-0.015em]">
              How the evening runs.
            </h2>
          </motion.div>

          <motion.ol
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "0px 0px -5% 0px" }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
            className="mt-10 relative border-l border-line pl-7 md:pl-9"
          >
            {event.schedule.map((it, i) => (
              <motion.li key={i} variants={fadeInUp} className="group relative pb-6 last:pb-0">
                <span
                  aria-hidden
                  className="absolute -left-[30px] md:-left-[42px] top-1.5 h-2 w-2 rounded-full border border-ember bg-canvas transition-colors group-hover:bg-ember"
                />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.32em] text-ember sm:w-24 shrink-0">
                    {it.t}
                  </div>
                  <p className="text-base text-ink/85 leading-snug">{it.label}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>

          <motion.div variants={fadeInUp} className="mt-16">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55">
              What to expect
            </span>
            <h2 className="mt-3 font-display text-3xl md:text-4xl leading-tight tracking-[-0.015em]">
              A few practical notes.
            </h2>
          </motion.div>

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "0px 0px -5% 0px" }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
            className="mt-8 space-y-4"
          >
            {event.expect.map((it, i) => (
              <motion.li
                key={i}
                variants={fadeInUp}
                className="flex items-start gap-4 rounded-2xl border border-line bg-canvas/40 px-5 py-4"
              >
                <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ember text-canvas">
                  <svg viewBox="0 0 14 10" width="10" height="8" fill="none" aria-hidden>
                    <path d="M1 5l4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-sm leading-relaxed text-ink/80">{it}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* Right: RSVP form (sticky on desktop) */}
        <div className="md:col-span-5">
          <motion.div variants={fadeInUp} className="md:sticky md:top-28">
            <div className="rounded-3xl border border-line bg-canvas p-7 md:p-8 shadow-xl shadow-black/5">
              <div className="flex items-center gap-3">
                <span className="block h-px w-8 bg-ember" />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55">
                  Reserve your spot
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl md:text-3xl tracking-[-0.01em]">
                RSVP for {event.where}.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                We'll send a confirmation, a parking note, and a reminder the morning of.
              </p>
              <div className="mt-6">
                <RsvpForm event={event} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionFrame>
  );
}
