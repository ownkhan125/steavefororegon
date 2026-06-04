"use client";

import { motion } from "motion/react";
import SplitText from "@/components/animations/split-text";

const easeOut = [0.16, 1, 0.3, 1];

export default function EventsHero({ data }) {
  return (
    <section className="relative isolate w-full overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="grain absolute inset-0 -z-20" aria-hidden />
      <div
        aria-hidden
        className="absolute -top-32 right-0 -z-10 h-[32rem] w-[32rem] rounded-full opacity-50 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(217,135,74,0.45) 0%, rgba(217,135,74,0) 65%)",
        }}
      />

      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.55, ease: easeOut }}
          className="inline-flex items-center gap-3"
        >
          <span className="block h-px w-10 bg-ember" />
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
            {data.eyebrow}
          </span>
        </motion.div>

        <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.4rem,6vw,5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
          <SplitText text={data.title} splitBy="word" stagger={0.04} delay={0.2} duration={0.75} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6, ease: easeOut }}
          className="mt-7 max-w-xl text-base md:text-[17px] leading-relaxed text-ink/75"
        >
          {data.body}
        </motion.p>
      </div>
    </section>
  );
}
