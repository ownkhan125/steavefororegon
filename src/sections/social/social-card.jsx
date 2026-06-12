"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import CreativeFrame from "@/components/ui/creative-frame";
import {
  FORMATS,
  getCategoryLabel,
  getPostNumber,
} from "@/lib/social-posts";
import { cn } from "@/utils/cn";

/**
 * Gallery card. The preview area is reserved as the creative's native
 * aspect ratio so feed (1:1) and story (9:16) cards can sit side by
 * side without distortion. Title block lives below the preview so the
 * artwork is never overlaid.
 */
export default function SocialCard({ post, index }) {
  const ref = useRef(null);
  const format = FORMATS[post.format];

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 220, damping: 26 }}
      className="group relative h-full"
      style={{ "--mx": "50%", "--my": "0%" }}
    >
      <Link
        href={`/social-media-posts/${post.slug}`}
        className={cn(
          "relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-canvas",
          "transition-[border-color,box-shadow] duration-500",
          "hover:border-ink/30 hover:shadow-[0_24px_60px_-22px_rgba(17,20,15,0.25)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60",
        )}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-30 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-ember via-ember-bright to-ember transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
        />

        {/* Preview shell — neutral mat color around the creative, since
            different posts use different background colors and we want
            them to read as artworks on a wall. */}
        <div className="relative shrink-0 bg-canvas-deep p-4 sm:p-5">
          <div className="relative">
            <CreativeFrame
              post={post}
              className="shadow-[0_18px_40px_-22px_rgba(17,20,15,0.45)]"
            />

            {/* Spotlight glow that tracks the cursor */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(220px circle at var(--mx) var(--my), rgba(255,210,170,0.55), transparent 65%)",
              }}
            />
          </div>

          {/* Floating chips on top of the mat */}
          <div className="pointer-events-none absolute left-7 top-7 z-10 flex items-center gap-2">
            <span className="rounded-full border border-line/70 bg-canvas/95 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.32em] text-ember backdrop-blur">
              {format.label} · {getPostNumber(post)}
            </span>
          </div>
          <span className="pointer-events-none absolute right-7 top-7 z-10 font-mono text-[10px] uppercase tracking-[0.32em] text-ink/45">
            {String((index ?? 0) + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="relative flex flex-1 flex-col p-6 md:p-7">
          <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-ink/55">
            {getCategoryLabel(post.category)} · {post.palette}
          </span>
          <h3 className="mt-3 font-display text-xl md:text-2xl leading-tight tracking-[-0.01em] line-clamp-2 min-h-[2lh]">
            {post.title}
          </h3>
          <p className="mt-3 text-[13px] leading-relaxed text-ink/65 line-clamp-2">
            {post.description}
          </p>

          <div className="mt-auto flex items-center justify-between border-t border-line pt-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-ink/55 transition-colors duration-300 group-hover:text-ember">
              Open creative
            </span>
            <span
              aria-hidden
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink/60 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-rotate-45 group-hover:border-ember group-hover:bg-ember group-hover:text-canvas group-hover:shadow-[0_8px_20px_-8px_rgba(182,101,29,0.6)]"
            >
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
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
