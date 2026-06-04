"use client";

import { motion } from "motion/react";
import Button from "@/components/ui/button";
import { useModals } from "@/components/providers/modal-provider";

export default function VolunteerDonate({ data }) {
  const { openDonate } = useModals();
  return (
    <section className="relative isolate overflow-hidden bg-canvas-soft py-20 md:py-28">
      <div className="relative mx-auto max-w-3xl px-6 md:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -5% 0px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
            {data.eyebrow}
          </span>
          <h2 className="mt-5 font-display text-[clamp(1.8rem,4.5vw,3rem)] leading-[1.1] tracking-[-0.015em]">
            {data.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink/70">
            {data.body}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button onClick={openDonate} arrow>
              Chip in instead
            </Button>
            <Button href="/about" variant="ghost">
              Meet Steave
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
