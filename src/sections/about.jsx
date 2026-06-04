'use client'

import Image from 'next/image'

import { motion } from 'motion/react'

import SectionFrame from '@/components/animations/section-frame'
import SplitText from '@/components/animations/split-text'
import { useModals } from '@/components/providers/modal-provider'
import { about, brand } from '@/lib/content'
import { fadeInUp } from '@/animations/variants'

export default function About() {
  const { openImage } = useModals();

  return (
    <SectionFrame
      id="about"
      eyebrow="01 / About"
      className="py-24 md:py-32 lg:py-40"
      innerClassName="mx-auto max-w-[1400px]"
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-10 lg:gap-16 items-start">
        {/* Portrait */}
        <motion.div variants={fadeInUp} className="md:col-span-5">
          <PortraitFrame
            onOpen={() =>
              openImage({
                src: about.portrait,
                alt: brand.candidate,
                caption: `${brand.candidate} — ${brand.office}`,
              })
            }
          />
        </motion.div>

        {/* Content */}
        <div className="md:col-span-7 md:pt-6">
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center gap-3"
          >
            <span className="block h-px w-10 bg-ember" />
            <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
              {about.eyebrow}
            </span>
          </motion.div>

          <h2 className="mt-6 font-display text-[clamp(2rem,5vw,3.75rem)] font-medium leading-[1.12] tracking-[-0.01em]">
            <SplitText
              text={about.headline}
              splitBy="word"
              stagger={0.05}
              duration={0.9}
              inView
            />
          </h2>

          <motion.div
            variants={fadeInUp}
            className="mt-8 space-y-5 max-w-2xl text-base md:text-[17px] leading-relaxed text-ink/75"
          >
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="mt-10 font-display italic text-lg text-ember"
          >
            {about.signature}
          </motion.div>
        </div>
      </div>
    </SectionFrame>
  );
}

function PortraitFrame({ onOpen }) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      whileHover="hover"
      whileTap={{ scale: 0.985 }}
      className="group relative block aspect-[4/5] w-full max-w-md text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ember/60 rounded-sm"
      aria-label="View larger portrait"
    >
      {/* Ember offset block */}
      <motion.span
        aria-hidden
        variants={{ hover: { x: -10, y: 10 } }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        className="absolute inset-3 -translate-x-3 translate-y-3 bg-ember/20 rounded-sm"
      />

      {/* Main portrait card */}
      <div className="relative h-full w-full overflow-hidden rounded-sm border border-ink/12 bg-moss">
        <Image
          src={about.portrait}
          alt="Steave Anderson"
          fill
          sizes="(min-width: 768px) 42vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
        />
        {/* Overlay for text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(17,20,15,0.35) 0%, rgba(17,20,15,0) 35%, rgba(17,20,15,0) 60%, rgba(17,20,15,0.7) 100%)",
          }}
        />
        <div className="grain absolute inset-0 mix-blend-multiply opacity-30" />

        {/* Caption */}
        <div className="absolute left-6 top-6 right-6 flex items-start justify-between text-canvas">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-canvas/80">
              Candidate
            </div>
            <div className="mt-2 font-display text-2xl leading-tight">
              Steave
              <br />
              Anderson
            </div>
          </div>
          <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-canvas/70 text-right">
            <div>OR · 2026</div>
            <div className="mt-1">Senate</div>
          </div>
        </div>

        {/* Hover hint */}
        <motion.div
          variants={{
            hover: { opacity: 1, y: 0 },
          }}
          initial={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-canvas/90 backdrop-blur-sm px-5 py-2 font-mono text-[10px] uppercase tracking-[0.3em] text-ink shadow-lg">
            View portrait
            <svg viewBox="0 0 14 10" width="14" height="10" fill="none">
              <path
                d="M0 5h12M8 1l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </motion.div>

        <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
          <div className="text-canvas/85 font-mono text-[10px] uppercase tracking-[0.25em]">
            "Show up. Listen. Deliver."
          </div>
          <div className="flex flex-col items-end">
            <span className="block h-3 w-3 rounded-full bg-ember ember-pulse" />
            <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.25em] text-canvas/75">
              Live
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}
