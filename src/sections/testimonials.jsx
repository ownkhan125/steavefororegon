'use client'

import { useState, useCallback, useEffect } from 'react'
import Image from 'next/image'

import { motion, AnimatePresence } from 'motion/react'

import SectionFrame from '@/components/animations/section-frame'
import SplitText from '@/components/animations/split-text'
import { testimonials } from '@/lib/content'
import { fadeInUp } from '@/animations/variants'

const easeOut = [0.16, 1, 0.3, 1];

/**
 * Stacked-card testimonial slider. Up to three cards are visible at any
 * time, stacked back-to-front with scale + y-offset + perspective for
 * cinematic depth. Advancing moves the front card off and pulls the
 * others forward.
 */
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const total = testimonials.length;

  const advance = useCallback(
    (delta) => {
      setDirection(delta);
      setIndex((i) => (i + delta + total) % total);
    },
    [total],
  );

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") advance(1);
      if (e.key === "ArrowLeft") advance(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [advance]);

  return (
    <SectionFrame
      id="voices"
      eyebrow="05 / Voices"
      className="py-24 md:py-32 lg:py-40 bg-canvas-soft/40"
      innerClassName="mx-auto max-w-[1400px]"
      cornerColor="bg-moss"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-end mb-14 md:mb-20">
        <motion.div variants={fadeInUp} className="md:col-span-7">
          <span className="inline-flex items-center gap-3">
            <span className="block h-px w-10 bg-ember" />
            <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
              Voices from Oregon
            </span>
          </span>
          <h2 className="mt-6 font-display text-[clamp(2rem,5vw,3.75rem)] leading-[1.1] tracking-[-0.015em]">
            <SplitText
              text="What Oregonians are saying."
              splitBy="word"
              stagger={0.05}
              duration={0.9}
            />
          </h2>
        </motion.div>

        <motion.p
          variants={fadeInUp}
          className="md:col-span-5 text-[15px] md:text-base leading-relaxed text-ink/65 max-w-md md:justify-self-end"
        >
          Unscripted quotes from supporters across the state — collected on
          porches, in coffee shops, and after town halls.
        </motion.p>
      </div>

      <motion.div variants={fadeInUp} className="grid lg:grid-cols-12 gap-10 items-center">
        {/* Card stack */}
        <div className="lg:col-span-8 relative" style={{ perspective: "1500px" }}>
          <div className="relative aspect-[6/5] sm:aspect-[7/5] lg:aspect-[16/9] w-full">
            {testimonials.map((t, i) => {
              const offset = (i - index + total) % total;
              const isVisible = offset < 3;
              const isFront = offset === 0;

              return (
                <motion.article
                  key={i}
                  initial={false}
                  animate={{
                    y: offset === 0 ? 0 : 30 + offset * 22,
                    x: offset === 0 ? 0 : offset * -8,
                    scale: 1 - offset * 0.05,
                    rotateX: offset * -6,
                    rotateZ: offset * 1.5,
                    opacity: isVisible ? (isFront ? 1 : 0.55 - offset * 0.15) : 0,
                    filter: isFront ? "blur(0px)" : `blur(${offset * 1.2}px)`,
                    zIndex: total - offset,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 180,
                    damping: 22,
                    mass: 0.9,
                  }}
                  drag={isFront ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -80) advance(1);
                    else if (info.offset.x > 80) advance(-1);
                  }}
                  style={{
                    transformOrigin: "center top",
                    transformStyle: "preserve-3d",
                  }}
                  className="absolute inset-0"
                >
                  <Card testimonial={t} disabled={!isFront} />
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Controls */}
        <div className="lg:col-span-4 flex flex-col gap-7">
          <div className="flex items-baseline justify-between">
            <span className="font-display text-5xl md:text-6xl tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="font-mono text-xs text-ink/55">
              of {String(total).padStart(2, "0")}
            </span>
          </div>

          <div className="relative h-px w-full bg-line">
            <motion.span
              className="absolute inset-y-0 left-0 bg-ember"
              animate={{ width: `${((index + 1) / total) * 100}%` }}
              transition={{ type: "spring", stiffness: 200, damping: 28 }}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: easeOut }}
            >
              <div className="font-display text-xl md:text-2xl leading-tight">
                {testimonials[index].name}
              </div>
              <div className="mt-1 text-sm text-ink/65">
                {testimonials[index].role}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45">
                {testimonials[index].where}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-3 pt-2">
            <NavButton onClick={() => advance(-1)} dir="prev" />
            <NavButton onClick={() => advance(1)} dir="next" />
            <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/40">
              Drag · arrows
            </span>
          </div>
        </div>
      </motion.div>
    </SectionFrame>
  );
}

function Card({ testimonial, disabled }) {
  return (
    <div
      className="group relative h-full w-full overflow-hidden rounded-[1.75rem] border border-line bg-canvas shadow-[0_22px_60px_-32px_rgba(17,20,15,0.5)] p-7 md:p-10 lg:p-12 flex flex-col justify-between"
      style={{
        userSelect: disabled ? "none" : "auto",
        cursor: disabled ? "default" : "grab",
      }}
    >
      {/* Ember corner accent */}
      <span aria-hidden className="absolute top-0 left-0 h-1 w-24 bg-ember" />

      {/* Big quote mark */}
      <span
        aria-hidden
        className="absolute top-4 right-7 font-display text-[7rem] md:text-[10rem] leading-none text-ember/25 select-none"
        style={{ lineHeight: 1 }}
      >
        "
      </span>

      <blockquote className="relative font-display text-xl md:text-2xl lg:text-[1.75rem] leading-[1.3] tracking-[-0.005em] text-ink max-w-2xl">
        {testimonial.quote}
      </blockquote>

      <footer className="relative mt-8 flex items-center gap-4">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-line bg-canvas-soft">
          <Image
            src={testimonial.avatar}
            alt=""
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <div className="font-display text-lg leading-tight">
            {testimonial.name}
          </div>
          <div className="text-sm text-ink/65 truncate">
            {testimonial.role} · {testimonial.where}
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavButton({ onClick, dir }) {
  const isPrev = dir === "prev";
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.92 }}
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      aria-label={isPrev ? "Previous testimonial" : "Next testimonial"}
      className="group relative inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-line text-ink hover:border-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ember/60"
    >
      <span
        aria-hidden
        className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100"
      />
      <span className="relative z-10 transition-colors duration-300 group-hover:text-canvas">
        <svg viewBox="0 0 14 10" width="16" height="12" fill="none">
          {isPrev ? (
            <path
              d="M14 5H2M6 1L2 5l4 4"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M0 5h12M8 1l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>
      </span>
    </motion.button>
  );
}
