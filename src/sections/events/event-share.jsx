"use client";

import { motion } from "motion/react";
import SectionFrame from "@/components/animations/section-frame";
import { fadeInUp } from "@/animations/variants";

export default function EventShare({ event }) {
  const url = typeof window !== "undefined"
    ? window.location.href
    : `https://steavefororegon.com/events/${event.slug}`;
  const text = `Join me at ${event.title} on ${event.date} in ${event.where}.`;

  const channels = [
    {
      label: "Email a friend",
      href: `mailto:?subject=${encodeURIComponent(event.title)}&body=${encodeURIComponent(text + "\n\n" + url)}`,
    },
    {
      label: "Share on Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    },
    {
      label: "Share on X",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
    },
  ];

  return (
    <SectionFrame
      eyebrow="02 / Spread the word"
      className="py-20 md:py-24 bg-canvas-soft/50"
      innerClassName="mx-auto max-w-[1400px]"
    >
      <motion.div variants={fadeInUp} className="grid grid-cols-1 gap-8 md:grid-cols-12 items-end">
        <div className="md:col-span-7">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55">
            Tell a neighbor
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-4xl leading-tight tracking-[-0.015em]">
            One more chair, one more vote.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/70">
            The campaign grows the way real movements grow — one neighbor invited by another. Pass this event along.
          </p>
        </div>
        <div className="md:col-span-5 flex flex-wrap gap-3 md:justify-end">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/30 px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
            >
              {c.label}
              <svg viewBox="0 0 14 10" width="14" height="10" fill="none" className="transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-1">
                <path d="M0 5h12M8 1l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          ))}
        </div>
      </motion.div>
    </SectionFrame>
  );
}
