"use client";

import { motion } from "motion/react";
import SectionFrame from "@/components/animations/section-frame";
import SplitText from "@/components/animations/split-text";
import EventCard from "@/components/ui/event-card";
import { fadeInUp } from "@/animations/variants";

export default function RelatedEvents({ events }) {
  if (!events?.length) return null;

  return (
    <SectionFrame
      eyebrow="03 / More events"
      className="py-20 md:py-28"
      innerClassName="mx-auto max-w-[1400px]"
    >
      <motion.div variants={fadeInUp} className="max-w-2xl">
        <span className="inline-flex items-center gap-3">
          <span className="block h-px w-10 bg-ember" />
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
            Also on the trail
          </span>
        </span>
        <h2 className="mt-5 font-display text-[clamp(1.8rem,4.5vw,3rem)] leading-[1.1] tracking-[-0.015em]">
          <SplitText text="Other stops you might catch." splitBy="word" stagger={0.035} duration={0.65} />
        </h2>
      </motion.div>

      <motion.ul
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -5% 0px" }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } } }}
        className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {events.map((e) => (
          <motion.li key={e.slug} variants={fadeInUp}>
            <EventCard event={e} variant="compact" />
          </motion.li>
        ))}
      </motion.ul>
    </SectionFrame>
  );
}
