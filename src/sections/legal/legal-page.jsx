"use client";

import { motion } from "motion/react";
import Link from "next/link";
import SectionFrame from "@/components/animations/section-frame";
import SplitText from "@/components/animations/split-text";
import { fadeInUp } from "@/animations/variants";

const easeOut = [0.16, 1, 0.3, 1];

export default function LegalPage({ data }) {
  return (
    <>
      <section className="relative isolate w-full overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16">
        <div className="grain absolute inset-0 -z-20" aria-hidden />

        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.55, ease: easeOut }}
            className="inline-flex items-center gap-3"
          >
            <span className="block h-px w-10 bg-ember" />
            <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
              {data.hero.eyebrow}
            </span>
          </motion.div>

          <h1 className="mt-6 font-display text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            <SplitText text={data.hero.title} splitBy="word" stagger={0.04} delay={0.2} duration={0.7} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.55, ease: easeOut }}
            className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/50"
          >
            {data.hero.updated}
          </motion.p>
        </div>
      </section>

      <SectionFrame
        eyebrow="Read"
        className="py-16 md:py-24"
        innerClassName="mx-auto max-w-3xl"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -5% 0px" }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } } }}
          className="space-y-12"
        >
          {data.sections.map((s) => (
            <motion.div key={s.h} variants={fadeInUp}>
              <h2 className="font-display text-2xl md:text-3xl leading-snug tracking-[-0.01em]">
                {s.h}
              </h2>
              <p className="mt-4 text-base md:text-[17px] leading-relaxed text-ink/75">
                {s.body}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -5% 0px" }}
          transition={{ duration: 0.5 }}
          className="mt-16 flex flex-wrap items-center gap-6 border-t border-line pt-8 text-sm text-ink/60"
        >
          <span>Questions?</span>
          <Link href="/contact" className="text-ember underline-offset-4 hover:underline">
            Email the campaign
          </Link>
          <Link href="/" className="text-ink/55 hover:text-ember transition-colors">
            ← Back to home
          </Link>
        </motion.div>
      </SectionFrame>
    </>
  );
}
