'use client'

import Image from 'next/image'

import gsap from 'gsap'
import { motion } from 'motion/react'

import SplitText from '@/components/animations/split-text'
import Button from '@/components/ui/button'
import { useModals } from '@/components/providers/modal-provider'
import { useGsap } from '@/hooks/use-gsap'
import { hero, brand, portraitImage } from '@/lib/content'

const easeOut = [0.16, 1, 0.3, 1];

export default function Hero() {
  const { openDonate, openImage } = useModals();
  const scope = useGsap(() => {
    // Drifting hero orb — sine wave physics-feeling motion
    gsap.fromTo(
      ".hero-orb",
      { scale: 0.7, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.6, ease: "power3.out", delay: 0.2 },
    );
    gsap.to(".hero-orb", {
      x: 40,
      y: 30,
      duration: 7,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    // Floating hill parallax — each hill drifts subtly
    gsap.to(".hill-1", {
      y: -8,
      duration: 4,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
    gsap.to(".hill-2", {
      y: -14,
      duration: 5.5,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: 0.5,
    });
    gsap.to(".hill-3", {
      y: -6,
      duration: 6,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: 1,
    });

    // Sun rotates very slowly
    gsap.to(".hero-sun", {
      rotate: 360,
      duration: 60,
      ease: "none",
      repeat: -1,
    });

  }, []);

  return (
    <section
      ref={scope}
      className="relative isolate flex min-h-screen w-full flex-col overflow-hidden pt-24 md:pt-28"
    >
      {/* Background: warm canvas + subtle grain */}
      <div className="grain absolute inset-0 -z-20" aria-hidden />

      {/* Drifting ember orb */}
      <div
        className="hero-orb absolute -top-32 -right-32 -z-10 h-[36rem] w-[36rem] rounded-full opacity-0 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(217,135,74,0.55) 0%, rgba(217,135,74,0) 65%)",
        }}
        aria-hidden
      />

      {/* Vertical label */}
      <div className="pointer-events-none absolute left-3 top-1/2 hidden -translate-y-1/2 lg:block">
        <div className="-rotate-90 font-mono text-[10px] uppercase tracking-[0.4em] text-ink/40">
          Est. {brand.cycle} · Oregon
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8 lg:gap-12 items-center">
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7, ease: easeOut }}
              className="inline-flex items-center gap-3"
            >
              <span className="block h-px w-10 bg-ember" />
              <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
                {hero.eyebrow}
              </span>
            </motion.div>

            <h1 className="mt-7 font-display text-[clamp(2.6rem,7vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.02em]">
              <SplitText
                text={hero.headline}
                splitBy="word"
                stagger={0.06}
                delay={0.4}
                duration={1}
                as="span"
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8, ease: easeOut }}
              className="mt-8 max-w-xl text-base md:text-[17px] leading-relaxed text-ink/75"
            >
              {hero.body}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.8, ease: easeOut }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <Button onClick={openDonate} arrow>
                {hero.ctaPrimary.label}
              </Button>
              <Button href={hero.ctaSecondary.href} variant="ghost">
                {hero.ctaSecondary.label}
              </Button>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6, duration: 1 }}
              className="mt-14 grid grid-cols-3 gap-x-6 gap-y-2 max-w-md border-t border-line pt-6"
            >
              {hero.meta.map((m) => (
                <div key={m.k} className="flex flex-col">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/50">
                    {m.k}
                  </dt>
                  <dd className="mt-2 font-display text-2xl text-ink">
                    {m.v}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Landscape art block with candidate inset */}
          <div className="md:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 1.1, ease: easeOut }}
              className="relative aspect-square w-full"
            >
              <LandscapeArt
                onOpenPortrait={() =>
                  openImage({
                    src: portraitImage,
                    alt: brand.candidate,
                    caption: `${brand.candidate} — ${brand.office}`,
                  })
                }
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom marquee */}
      <Marquee />
    </section>
  );
}

function LandscapeArt({ onOpenPortrait }) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[2rem] border border-line bg-canvas-soft">
      {/* Frame ticks */}
      <span className="absolute left-3 top-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ink/40">
        / OR
      </span>
      <span className="absolute right-3 top-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ink/40">
        45.5°N
      </span>
      <span className="absolute left-3 bottom-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ink/40">
        EST 2026
      </span>
      <span className="absolute right-3 bottom-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ink/40">
        123.0°W
      </span>

      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F2EADA" />
            <stop offset="100%" stopColor="#E9DEC7" />
          </linearGradient>
          <linearGradient id="h1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7E9B7E" />
            <stop offset="100%" stopColor="#577059" />
          </linearGradient>
          <linearGradient id="h2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2D5142" />
            <stop offset="100%" stopColor="#1F3A2E" />
          </linearGradient>
          <linearGradient id="h3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B1F18" />
            <stop offset="100%" stopColor="#11140F" />
          </linearGradient>
        </defs>

        <rect width="400" height="400" fill="url(#sky)" />

        {/* Sun */}
        <g className="hero-sun" style={{ transformOrigin: "270px 130px" }}>
          <circle cx="270" cy="130" r="48" fill="#D9874A" opacity="0.85" />
          <circle cx="270" cy="130" r="58" fill="none" stroke="#B6651D" strokeWidth="0.6" strokeDasharray="2 4" />
          <circle cx="270" cy="130" r="72" fill="none" stroke="#B6651D" strokeWidth="0.4" strokeDasharray="1 6" opacity="0.6" />
        </g>

        {/* Bird specs */}
        <path d="M70 100 q5 -6 10 0 q5 -6 10 0" stroke="#11140F" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <path d="M120 80 q4 -5 8 0 q4 -5 8 0" stroke="#11140F" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.7" />

        {/* Hills back to front */}
        <path className="hill-1" d="M0 250 L60 220 L120 240 L180 200 L260 230 L340 210 L400 240 L400 400 L0 400 Z" fill="url(#h1)" />
        <path className="hill-2" d="M0 290 L80 260 L160 285 L220 255 L300 290 L400 270 L400 400 L0 400 Z" fill="url(#h2)" />
        <path className="hill-3" d="M0 340 L60 320 L140 345 L220 315 L320 350 L400 330 L400 400 L0 400 Z" fill="url(#h3)" />

        {/* Tree silhouettes on near hill */}
        <g fill="#11140F">
          <polygon points="100,335 95,360 105,360" />
          <polygon points="160,330 154,360 166,360" />
          <polygon points="245,340 239,365 251,365" />
          <polygon points="310,335 304,362 316,362" />
        </g>

        {/* River reflection lines */}
        <path d="M40 380 L380 380" stroke="#D9874A" strokeWidth="0.5" opacity="0.4" />
        <path d="M80 385 L320 385" stroke="#D9874A" strokeWidth="0.3" opacity="0.3" />
      </svg>

      {/* Polaroid-style candidate inset */}
      <motion.button
        type="button"
        onClick={onOpenPortrait}
        initial={{ opacity: 0, y: 20, rotate: -8 }}
        animate={{ opacity: 1, y: 0, rotate: -6 }}
        transition={{ delay: 1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ rotate: -2, y: -4, scale: 1.04 }}
        className="group absolute bottom-5 left-5 md:bottom-7 md:left-7 w-28 md:w-32 lg:w-36 rounded-md bg-canvas p-2 pb-3 shadow-2xl shadow-black/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember/60"
        aria-label="View candidate portrait"
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-moss">
          <Image
            src={portraitImage}
            alt={brand.candidate}
            fill
            sizes="(min-width: 1024px) 144px, (min-width: 768px) 128px, 112px"
            className="object-cover"
          />
        </div>
        <div className="mt-2 flex items-center justify-between px-1">
          <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-ink/60">
            {brand.candidate.split(" ")[0]}
          </span>
          <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-ember">
            2026
          </span>
        </div>
      </motion.button>
    </div>
  );
}

function Marquee() {
  const items = [
    "Working Oregon",
    "Practical Solutions",
    "Zero PAC Dollars",
    "36 Counties",
    "Real Action",
    "Rooted in Oregon",
  ];
  // Duplicate for seamless loop
  const loop = [...items, ...items];

  return (
    <div className="relative border-y border-line bg-canvas-soft/40">
      <div className="overflow-hidden">
        <div className="marquee-track flex w-max items-center gap-12 whitespace-nowrap py-4">
          {loop.map((item, i) => (
            <span key={i} className="flex items-center gap-12">
              <span className="font-display text-xl md:text-2xl text-ink/80">
                {item}
              </span>
              <span className="h-1 w-1 rounded-full bg-ember" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
