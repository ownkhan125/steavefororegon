"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Button from "@/components/ui/button";
import SplitText from "@/components/animations/split-text";
import { useModals } from "@/components/providers/modal-provider";

export default function AboutCta() {
  const { openDonate } = useModals();
  return (
    <section className="relative isolate overflow-hidden bg-canvas-soft py-24 md:py-32">
      <div
        aria-hidden
        className="absolute -bottom-32 -right-32 -z-10 h-[28rem] w-[28rem] rounded-full opacity-50 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(45,81,66,0.45) 0%, rgba(45,81,66,0) 65%)",
        }}
      />

      <div className="relative mx-auto max-w-3xl px-6 md:px-10 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -5% 0px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-3"
        >
          <span className="block h-px w-10 bg-ember" />
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
            What's next
          </span>
          <span className="block h-px w-10 bg-ember" />
        </motion.span>

        <h2 className="mt-7 font-display text-[clamp(2rem,6vw,4rem)] font-medium leading-[1.05] tracking-[-0.015em]">
          <SplitText
            text="Walk a precinct, host a porch, fund a sign."
            splitBy="word"
            stagger={0.045}
            duration={0.7}
          />
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -5% 0px" }}
          transition={{ delay: 0.2, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-ink/75"
        >
          The campaign moves at the pace of neighbors talking to neighbors. Pick one thing — small or big — and we'll plug you in this week.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -5% 0px" }}
          transition={{ delay: 0.35, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Button onClick={openDonate} arrow>
            Chip in
          </Button>
          <Button href="/volunteer" variant="ghost">
            Volunteer
          </Button>
          <Link
            href="/events"
            className="text-sm font-mono uppercase tracking-[0.28em] text-ink/55 hover:text-ember transition-colors"
          >
            See upcoming events →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
