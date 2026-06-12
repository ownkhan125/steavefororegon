"use client";

import { motion } from "motion/react";
import SectionFrame from "@/components/animations/section-frame";
import SocialCard from "@/sections/social/social-card";
import { fadeInUp } from "@/animations/variants";

export default function SocialRelated({ posts }) {
  if (!posts?.length) return null;
  return (
    <SectionFrame
      eyebrow="04 / Related"
      className="py-16 md:py-24"
      innerClassName="mx-auto max-w-[1400px]"
    >
      <motion.div variants={fadeInUp} className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="inline-flex items-center gap-3">
            <span className="block h-px w-10 bg-ember" />
            <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
              Related creatives
            </span>
          </span>
          <h2 className="mt-5 font-display text-[clamp(1.6rem,3.5vw,2.4rem)] leading-[1.1] tracking-[-0.015em]">
            From the same shelf.
          </h2>
        </div>
      </motion.div>

      <motion.ul
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -5% 0px" }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
        }}
        className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {posts.map((p, i) => (
          <motion.li key={p.slug} variants={fadeInUp}>
            <SocialCard post={p} index={i} />
          </motion.li>
        ))}
      </motion.ul>
    </SectionFrame>
  );
}
