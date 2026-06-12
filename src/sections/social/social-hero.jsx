"use client";

import { motion } from "motion/react";
import SplitText from "@/components/animations/split-text";
import { posts, FORMATS } from "@/lib/social-posts";

const easeOut = [0.16, 1, 0.3, 1];

export default function SocialHero() {
  const feedCount = posts.filter((p) => p.format === "feed").length;
  const storyCount = posts.filter((p) => p.format === "story").length;

  return (
    <section className="relative isolate w-full overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="grain absolute inset-0 -z-20" aria-hidden />
      <div
        aria-hidden
        className="absolute -top-40 right-0 -z-10 h-[34rem] w-[34rem] rounded-full opacity-50 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(217,135,74,0.45) 0%, rgba(217,135,74,0) 65%)",
        }}
      />
      <div
        aria-hidden
        className="absolute -bottom-32 -left-20 -z-10 h-[26rem] w-[26rem] rounded-full opacity-40 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(31,58,46,0.55) 0%, rgba(31,58,46,0) 65%)",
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
            Social media · Press kit
          </span>
        </motion.div>

        <div className="mt-7 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-8">
            <h1 className="font-display text-[clamp(2.4rem,6vw,5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
              <SplitText
                text="The campaign, in pixels."
                splitBy="word"
                stagger={0.04}
                delay={0.2}
                duration={0.75}
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6, ease: easeOut }}
              className="mt-7 max-w-2xl text-base md:text-[17px] leading-relaxed text-ink/75"
            >
              A curated library of every social-media creative the
              campaign has shipped — square feed covers, vertical stories,
              event posters, and quote slides. Every file renders at its
              native size so you can repost, screenshot, or hand it to a
              printer without losing a pixel.
            </motion.p>
          </div>

          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6, ease: easeOut }}
            className="md:col-span-4 grid grid-cols-2 gap-x-6 gap-y-6 self-end border-t border-line pt-6 md:border-t-0 md:pt-0 md:border-l md:pl-8"
          >
            <Stat k="Total" v={posts.length} sub="creatives" />
            <Stat k={FORMATS.feed.badge} v={feedCount} sub={`${FORMATS.feed.label.toLowerCase()} covers`} />
            <Stat k={FORMATS.story.badge} v={storyCount} sub={`${FORMATS.story.label.toLowerCase()} slides`} />
            <Stat k="Print" v="@1×" sub="native 1080px" />
          </motion.dl>
        </div>
      </div>
    </section>
  );
}

function Stat({ k, v, sub }) {
  return (
    <div className="flex flex-col">
      <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/50">
        {k}
      </dt>
      <dd className="mt-2 font-display text-3xl leading-none tracking-[-0.01em]">
        {v}
      </dd>
      {sub && (
        <dd className="mt-1 text-[12px] text-ink/55 leading-relaxed">{sub}</dd>
      )}
    </div>
  );
}
