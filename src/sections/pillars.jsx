"use client";

import { motion } from "motion/react";
import { pillars } from "@/lib/content";
import SectionFrame from "@/components/animations/section-frame";
import { fadeInUp } from "@/animations/variants";

export default function Pillars() {
  return (
    <SectionFrame
      eyebrow="02 / Pillars"
      className="py-24 md:py-32 bg-canvas-soft/40"
      innerClassName="mx-auto max-w-[1400px]"
      cornerColor="bg-moss"
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <motion.div variants={fadeInUp}>
          <span className="inline-flex items-center gap-3">
            <span className="block h-px w-10 bg-ember" />
            <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
              Why Steave
            </span>
          </span>
          <h2 className="mt-6 font-display text-[clamp(1.9rem,4.4vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.01em] max-w-2xl">
            Three commitments. Held to in writing.
          </h2>
        </motion.div>

        <motion.p
          variants={fadeInUp}
          className="max-w-sm text-base text-ink/65 leading-relaxed"
        >
          Every promise on this site is on the public record — measurable,
          dated, and reviewable by any Oregonian.
        </motion.p>
      </div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-px bg-line">
        {pillars.map((p, i) => (
          <PillarCard key={p.n} {...p} index={i} />
        ))}
      </div>
    </SectionFrame>
  );
}

function PillarCard({ n, title, body, index }) {
  return (
    <motion.div
      variants={fadeInUp}
      whileHover="hover"
      className="group relative isolate bg-canvas p-7 md:p-7 lg:p-10 xl:p-12 min-h-[20rem] transition-colors duration-500 hover:bg-moss"
    >
      {/* Number */}
      <div className="flex items-baseline justify-between text-ink/70 group-hover:text-canvas/70 transition-colors duration-500">
        <span className="font-mono text-xs tracking-[0.3em]">{n}</span>
        <motion.span
          aria-hidden
          className="block h-px w-12 bg-ember origin-right"
          variants={{
            hover: { scaleX: 1.6, transition: { duration: 0.6, ease: [0.16,1,0.3,1] } },
          }}
        />
      </div>

      <h3 className="mt-12 font-display text-2xl md:text-2xl lg:text-3xl xl:text-[2rem] leading-[1.05] tracking-[-0.01em] text-ink group-hover:text-canvas transition-colors duration-500">
        {title}
      </h3>

      <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink/70 group-hover:text-canvas/75 transition-colors duration-500">
        {body}
      </p>

      <motion.div
        variants={{
          hover: { x: 6, opacity: 1 },
        }}
        initial={{ opacity: 0.55 }}
        transition={{ duration: 0.5, ease: [0.16,1,0.3,1] }}
        className="mt-10 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55 group-hover:text-ember transition-colors duration-500"
      >
        Read more
        <svg viewBox="0 0 14 10" width="14" height="10" fill="none">
          <path d="M0 5h12M8 1l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </motion.div>
  );
}
