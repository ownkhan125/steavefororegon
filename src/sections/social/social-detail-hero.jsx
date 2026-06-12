"use client";

import Link from "next/link";
import { motion } from "motion/react";
import SplitText from "@/components/animations/split-text";
import {
  FORMATS,
  getCategoryLabel,
  getPostNumber,
} from "@/lib/social-posts";

const easeOut = [0.16, 1, 0.3, 1];

export default function SocialDetailHero({ post }) {
  const format = FORMATS[post.format];
  return (
    <section className="relative isolate w-full overflow-hidden pt-28 pb-10 md:pt-36 md:pb-12">
      <div className="grain absolute inset-0 -z-20" aria-hidden />

      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easeOut }}
          className="flex flex-wrap items-center gap-3"
        >
          <Link
            href="/social-media-posts"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55 hover:text-ember transition-colors"
          >
            <svg
              viewBox="0 0 14 10"
              width="14"
              height="10"
              fill="none"
              className="rotate-180"
            >
              <path
                d="M0 5h12M8 1l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            All creatives
          </Link>
          <span aria-hidden className="block h-3 w-px bg-line" />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ember">
            {format.label} · {getPostNumber(post)}
          </span>
          <span aria-hidden className="block h-3 w-px bg-line" />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55">
            {getCategoryLabel(post.category)}
          </span>
        </motion.div>

        <h1 className="mt-8 max-w-3xl font-display text-[clamp(2rem,5vw,4rem)] font-medium leading-[1.05] tracking-[-0.02em]">
          <SplitText
            text={post.title}
            splitBy="word"
            stagger={0.045}
            delay={0.15}
            duration={0.7}
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.55, ease: easeOut }}
          className="mt-6 max-w-2xl text-base md:text-[17px] leading-relaxed text-ink/75"
        >
          {post.description}
        </motion.p>
      </div>
    </section>
  );
}
