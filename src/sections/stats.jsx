"use client";

import { motion } from "motion/react";
import { stats } from "@/lib/content";
import SectionFrame from "@/components/animations/section-frame";
import Counter from "@/components/animations/counter";
import { fadeInUp } from "@/animations/variants";

export default function Stats() {
  return (
    <SectionFrame
      eyebrow="04 / Receipts"
      className="py-24 md:py-32 bg-ink text-canvas"
      innerClassName="mx-auto max-w-[1400px]"
      lineColor="bg-canvas/15"
      cornerColor="bg-ember"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
        <motion.div variants={fadeInUp} className="md:col-span-7">
          <span className="inline-flex items-center gap-3">
            <span className="block h-px w-10 bg-ember" />
            <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-canvas/55">
              By the numbers
            </span>
          </span>
          <h2 className="mt-6 font-display text-[clamp(2rem,4.8vw,3.5rem)] leading-[1.05] tracking-[-0.015em]">
            A campaign built on showing up.
          </h2>
        </motion.div>
        <motion.p
          variants={fadeInUp}
          className="md:col-span-5 text-[15px] md:text-base leading-relaxed text-canvas/65 max-w-md"
        >
          The numbers under every promise — public, verifiable, and updated as
          the campaign moves through each county.
        </motion.p>
      </div>

      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-canvas/15">
        {stats.map((s, i) => (
          <StatCell key={s.label} {...s} index={i} />
        ))}
      </div>
    </SectionFrame>
  );
}

function StatCell({ value, suffix, label }) {
  return (
    <motion.div
      variants={fadeInUp}
      className="group relative bg-ink p-6 md:p-8 lg:p-10 overflow-hidden"
    >
      {/* Ember underline grows on hover */}
      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-ember transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
      />
      <div className="font-display text-[clamp(3rem,6vw,5rem)] leading-none tracking-[-0.03em] text-canvas">
        <Counter value={value} suffix={suffix} />
      </div>
      <div className="mt-5 font-mono text-[10px] uppercase tracking-[0.3em] text-canvas/55">
        {label}
      </div>
    </motion.div>
  );
}
