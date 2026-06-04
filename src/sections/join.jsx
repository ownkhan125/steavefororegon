"use client";

import { motion } from "motion/react";
import gsap from "gsap";
import { useGsap } from "@/hooks/use-gsap";
import { join, brand } from "@/lib/content";
import SplitText from "@/components/animations/split-text";
import Button from "@/components/ui/button";
import { useModals } from "@/components/providers/modal-provider";

export default function Join() {
  const { openDonate } = useModals();
  const scope = useGsap(() => {
    gsap.to(".join-orb-1", {
      x: 80,
      y: -40,
      duration: 14,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
    gsap.to(".join-orb-2", {
      x: -60,
      y: 50,
      duration: 18,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: 1.5,
    });
    gsap.to(".join-orb-3", {
      rotate: 360,
      duration: 80,
      ease: "none",
      repeat: -1,
    });
  }, []);

  return (
    <section
      ref={scope}
      id="join"
      className="relative isolate overflow-hidden bg-canvas-soft py-32 md:py-40"
    >
      {/* Orbital decoration */}
      <div
        aria-hidden
        className="join-orb-1 absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full opacity-60 blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(217,135,74,0.5), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="join-orb-2 absolute -bottom-32 -right-32 h-[32rem] w-[32rem] rounded-full opacity-50 blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(45,81,66,0.5), transparent 70%)",
        }}
      />

      {/* Rotating ring */}
      <svg
        aria-hidden
        className="join-orb-3 pointer-events-none absolute left-1/2 top-1/2 h-[110vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 opacity-25"
        viewBox="0 0 800 800"
      >
        <defs>
          <path id="circ" d="M 400, 400 m -340, 0 a 340,340 0 1,1 680,0 a 340,340 0 1,1 -680,0" />
        </defs>
        <text fontSize="22" fontFamily="var(--font-mono)" letterSpacing="14" fill="#11140F">
          <textPath href="#circ">
            STEAVE FOR OREGON · 2026 · STEAVE FOR OREGON · 2026 · STEAVE FOR OREGON · 2026 ·
          </textPath>
        </text>
      </svg>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -5% 0px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-3"
        >
          <span className="block h-px w-10 bg-ember" />
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
            {join.eyebrow}
          </span>
          <span className="block h-px w-10 bg-ember" />
        </motion.div>

        <h2 className="mt-8 font-display text-[clamp(2.4rem,7vw,5.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
          <SplitText text={join.headline} splitBy="word" stagger={0.05} duration={0.75} />
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -5% 0px" }}
          transition={{ delay: 0.25, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-8 max-w-xl text-base md:text-[17px] leading-relaxed text-ink/75"
        >
          {join.body}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -5% 0px" }}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
        >
          <Button onClick={openDonate} arrow>
            {join.primary.label}
          </Button>
          <Button href={join.secondary.href} variant="ghost">
            {join.secondary.label}
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -5% 0px" }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="mt-12 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45"
        >
          {brand.name} · {brand.cycle}
        </motion.p>
      </div>
    </section>
  );
}
