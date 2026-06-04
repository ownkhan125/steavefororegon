'use client'

import Image from 'next/image'

import { motion } from 'motion/react'

import SectionFrame from '@/components/animations/section-frame'
import SplitText from '@/components/animations/split-text'
import { fadeInUp } from '@/animations/variants'

export default function AboutBlocks({ blocks }) {
  return (
    <SectionFrame
      eyebrow="02 / Story"
      className="py-24 md:py-32"
      innerClassName="mx-auto max-w-[1400px]"
    >
      <motion.div variants={fadeInUp} className="max-w-3xl">
        <span className="inline-flex items-center gap-3">
          <span className="block h-px w-10 bg-ember" />
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
            The story so far
          </span>
        </span>
        <h2 className="mt-5 font-display text-[clamp(1.8rem,4.5vw,3rem)] leading-[1.1] tracking-[-0.015em]">
          <SplitText
            text="Roots in the valley, work in the mill town, voice in the legislature."
            splitBy="word"
            stagger={0.035}
            duration={0.65}
          />
        </h2>
      </motion.div>

      <div className="mt-14 md:mt-20 space-y-20 md:space-y-28">
        {blocks.map((b, i) => (
          <Block key={b.title} block={b} index={i} />
        ))}
      </div>
    </SectionFrame>
  );
}

function Block({ block, index }) {
  const reverse = index % 2 === 1;
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
      }}
      className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10 items-center"
    >
      <motion.div
        variants={fadeInUp}
        className={`md:col-span-6 ${reverse ? "md:order-2" : ""}`}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-line bg-canvas-soft">
          <Image
            src={block.image}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          <span className="absolute left-4 top-4 font-mono text-[9px] uppercase tracking-[0.3em] text-canvas bg-ink/70 px-3 py-1 rounded-full">
            {String(index + 1).padStart(2, "0")} / {block.kicker}
          </span>
        </div>
      </motion.div>

      <motion.div
        variants={fadeInUp}
        className={`md:col-span-6 ${reverse ? "md:order-1" : ""}`}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55">
          {block.kicker}
        </span>
        <h3 className="mt-4 font-display text-3xl md:text-4xl leading-[1.1] tracking-[-0.015em]">
          {block.title}
        </h3>
        <p className="mt-5 text-base leading-relaxed text-ink/75 max-w-xl">
          {block.body}
        </p>
      </motion.div>
    </motion.div>
  );
}
