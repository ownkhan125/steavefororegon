"use client";

import { motion } from "motion/react";
import SectionFrame from "@/components/animations/section-frame";
import EventCard from "@/components/ui/event-card";
import { fadeInUp } from "@/animations/variants";

export default function EventsList({ events }) {
  return (
    <SectionFrame
      eyebrow="01 / Schedule"
      className="py-20 md:py-28"
      innerClassName="mx-auto max-w-[1400px]"
    >
      <motion.div variants={fadeInUp} className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="inline-flex items-center gap-3">
            <span className="block h-px w-10 bg-ember" />
            <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
              Upcoming events
            </span>
          </span>
          <h2 className="mt-5 font-display text-[clamp(1.8rem,4.5vw,3rem)] leading-[1.1] tracking-[-0.015em]">
            All scheduled stops on the trail.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-ink/70">
          Free to attend. RSVP for a seat — we keep counts so we don't run out of coffee or chairs.
        </p>
      </motion.div>

      <motion.ul
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -5% 0px" }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } } }}
        className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {events.map((e, i) => (
          <motion.li key={e.slug} variants={fadeInUp}>
            <EventCard event={e} index={i} />
          </motion.li>
        ))}
      </motion.ul>
    </SectionFrame>
  );
}
