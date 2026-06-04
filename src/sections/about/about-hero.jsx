'use client'

import Image from 'next/image'

import { motion } from 'motion/react'

import SplitText from '@/components/animations/split-text'
import { brand } from '@/lib/content'

const easeOut = [0.16, 1, 0.3, 1];

export default function AboutHero({ data }) {
  return (
    <section className="relative isolate w-full overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="grain absolute inset-0 -z-20" aria-hidden />
      <div
        aria-hidden
        className="absolute -top-32 -left-20 -z-10 h-[28rem] w-[28rem] rounded-full opacity-50 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(217,135,74,0.45) 0%, rgba(217,135,74,0) 65%)",
        }}
      />

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 md:grid-cols-12 md:gap-10 md:px-10 lg:gap-14 lg:px-16">
        <div className="md:col-span-7">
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

          <h1 className="mt-6 font-display text-[clamp(2.2rem,6vw,4.75rem)] font-medium leading-[1.05] tracking-[-0.02em]">
            <SplitText text={data.title} splitBy="word" stagger={0.04} delay={0.2} duration={0.75} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6, ease: easeOut }}
            className="mt-8 max-w-xl text-base md:text-[17px] leading-relaxed text-ink/75"
          >
            {data.body}
          </motion.p>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.7 }}
            className="mt-12 grid grid-cols-3 gap-x-6 gap-y-2 max-w-md border-t border-line pt-6"
          >
            <div className="flex flex-col">
              <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/50">CYCLE</dt>
              <dd className="mt-2 font-display text-2xl">{brand.cycle}</dd>
            </div>
            <div className="flex flex-col">
              <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/50">OFFICE</dt>
              <dd className="mt-2 font-display text-2xl">Senate</dd>
            </div>
            <div className="flex flex-col">
              <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/50">STATE</dt>
              <dd className="mt-2 font-display text-2xl">Oregon</dd>
            </div>
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.85, ease: easeOut }}
          className="md:col-span-5"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-line shadow-2xl shadow-black/15">
            <Image
              src={data.portrait}
              alt={brand.candidate}
              fill
              priority
              sizes="(min-width: 768px) 42vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-6 text-canvas">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-canvas/70">
                {brand.office}
              </div>
              <div className="mt-2 font-display text-2xl leading-tight">
                {brand.candidate}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
