"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import SectionFrame from "@/components/animations/section-frame";
import SplitText from "@/components/animations/split-text";
import { fadeInUp } from "@/animations/variants";

export default function ContactFaq({ data }) {
  const [open, setOpen] = useState(0);

  return (
    <SectionFrame
      eyebrow="02 / FAQ"
      className="py-24 md:py-32 bg-canvas-soft/50"
      innerClassName="mx-auto max-w-[1400px]"
    >
      <motion.div variants={fadeInUp} className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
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
          A short list of the things the campaign is asked most often. Don't see your question? Use the form above and we'll write back.
        </p>
      </motion.div>

      <motion.ul
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -5% 0px" }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
        className="mt-14 md:mt-16 max-w-4xl border-t border-line"
      >
        {data.items.map((it, i) => (
          <motion.li key={it.q} variants={fadeInUp} className="border-b border-line">
            <button
              type="button"
              onClick={() => setOpen(open === i ? -1 : i)}
              aria-expanded={open === i}
              className="group flex w-full items-center justify-between gap-4 py-6 text-left"
            >
              <span className="font-display text-lg md:text-xl leading-snug">
                {it.q}
              </span>
              <span
                aria-hidden
                className={`shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink/70 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${open === i ? "rotate-45 border-ember text-ember" : "group-hover:border-ink/40"}`}
              >
                <svg viewBox="0 0 14 14" width="12" height="12" fill="none">
                  <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pr-12 text-sm md:text-base leading-relaxed text-ink/70">
                    {it.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        ))}
      </motion.ul>
    </SectionFrame>
  );
}
