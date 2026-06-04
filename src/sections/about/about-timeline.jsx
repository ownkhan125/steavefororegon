"use client";

import { motion } from "motion/react";
import SectionFrame from "@/components/animations/section-frame";
import SplitText from "@/components/animations/split-text";
import { fadeInUp } from "@/animations/variants";

export default function AboutTimeline({ data }) {
  return (
    <SectionFrame
      eyebrow="04 / Timeline"
      className="py-24 md:py-32"
      innerClassName="mx-auto max-w-[1400px]"
    >
      <motion.div variants={fadeInUp} className="max-w-3xl">
        <span className="inline-flex items-center gap-3">
          <span className="block h-px w-10 bg-ember" />
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
            {data.eyebrow}
          </span>
        </span>
        <h2 className="mt-5 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.08] tracking-[-0.015em]">
          <SplitText text={data.title} splitBy="word" stagger={0.035} duration={0.65} />
        </h2>
      </motion.div>

      <motion.ol
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -5% 0px" }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
        }}
        className="mt-14 md:mt-20 relative border-l border-line pl-7 md:pl-10"
      >
        {data.items.map((it) => (
          <motion.li
            key={it.year}
            variants={fadeInUp}
            className="group relative pb-9 last:pb-0"
          >
            <span
              aria-hidden
              className="absolute -left-[34px] md:-left-[46px] top-1.5 h-2.5 w-2.5 rounded-full border border-ember bg-canvas transition-colors group-hover:bg-ember"
            />
            <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:gap-8">
              <div className="font-mono text-[10px] uppercase tracking-[0.32em] text-ember md:w-20 shrink-0">
                {it.year}
              </div>
              <p className="font-display text-lg md:text-xl leading-snug text-ink/90 max-w-2xl">
                {it.text}
              </p>
            </div>
          </motion.li>
        ))}
      </motion.ol>
    </SectionFrame>
  );
}
