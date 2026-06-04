"use client";

import { motion } from "motion/react";
import SectionFrame from "@/components/animations/section-frame";
import SplitText from "@/components/animations/split-text";
import { fadeInUp } from "@/animations/variants";

export default function AboutAwards({ data }) {
  return (
    <SectionFrame
      eyebrow="03 / Track record"
      className="py-24 md:py-32 bg-canvas-soft/50"
      innerClassName="mx-auto max-w-[1400px]"
    >
      <motion.div variants={fadeInUp} className="grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <span className="inline-flex items-center gap-3">
            <span className="block h-px w-10 bg-ember" />
            <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
              {data.eyebrow}
            </span>
          </span>
          <h2 className="mt-5 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.08] tracking-[-0.015em]">
            <SplitText text={data.title} splitBy="word" stagger={0.035} duration={0.65} />
          </h2>
        </div>
        <p className="md:col-span-5 text-sm text-ink/70 leading-relaxed">
          A short list of the work outside campaigning — the small business awards, the legislative testimony, the public stewardship recognitions.
        </p>
      </motion.div>

      <motion.ul
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -5% 0px" }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
        }}
        className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-5"
      >
        {data.items.map((it) => (
          <motion.li
            key={it.title}
            variants={fadeInUp}
            className="group relative overflow-hidden rounded-3xl border border-line bg-canvas p-7 md:p-8 transition-colors hover:border-ink/35"
          >
            <span
              aria-hidden
              className="absolute -top-px left-0 h-1 w-12 bg-ember origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
            />
            <div className="font-mono text-[10px] uppercase tracking-[0.32em] text-ember">
              {it.year}
            </div>
            <h3 className="mt-3 font-display text-2xl leading-tight tracking-[-0.01em]">
              {it.title}
            </h3>
            <p className="mt-3 text-sm text-ink/70 leading-relaxed">
              {it.body}
            </p>
          </motion.li>
        ))}
      </motion.ul>
    </SectionFrame>
  );
}
