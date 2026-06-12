"use client";

import Link from "next/link";
import { motion } from "motion/react";
import SectionFrame from "@/components/animations/section-frame";
import CreativeFrame from "@/components/ui/creative-frame";
import { FORMATS, getCategoryLabel } from "@/lib/social-posts";
import { fadeInUp } from "@/animations/variants";
import { cn } from "@/utils/cn";

export default function SocialPrevNext({ prev, next }) {
  if (!prev && !next) return null;

  return (
    <SectionFrame
      eyebrow="03 / Navigate"
      className="py-16 md:py-20"
      innerClassName="mx-auto max-w-[1400px]"
    >
      <motion.div variants={fadeInUp} className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="inline-flex items-center gap-3">
            <span className="block h-px w-10 bg-ember" />
            <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
              Next in the library
            </span>
          </span>
          <h2 className="mt-5 font-display text-[clamp(1.6rem,3.5vw,2.4rem)] leading-[1.1] tracking-[-0.015em]">
            Keep flipping through the press kit.
          </h2>
        </div>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <NavCard post={prev} direction="prev" />
        <NavCard post={next} direction="next" />
      </div>
    </SectionFrame>
  );
}

function NavCard({ post, direction }) {
  if (!post) return null;
  const isPrev = direction === "prev";
  const format = FORMATS[post.format];

  return (
    <motion.div variants={fadeInUp}>
      <Link
        href={`/social-media-posts/${post.slug}`}
        className={cn(
          "group relative flex h-full overflow-hidden rounded-3xl border border-line bg-canvas",
          "transition-[border-color,box-shadow] duration-500",
          "hover:border-ink/30 hover:shadow-[0_24px_60px_-22px_rgba(17,20,15,0.25)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60",
        )}
      >
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-0 z-30 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-ember via-ember-bright to-ember transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100",
            isPrev ? "right-0 origin-right" : "left-0",
          )}
        />

        <div
          className={cn(
            "relative grid grid-cols-12 gap-0 w-full items-stretch",
            isPrev ? "" : "",
          )}
        >
          {/* Thumbnail */}
          <div
            className={cn(
              "relative col-span-5 sm:col-span-4 bg-canvas-deep p-3 sm:p-4 flex items-center justify-center",
              isPrev ? "order-1" : "order-2",
            )}
          >
            <div
              className={cn(
                "w-full",
                post.format === "story" ? "max-w-[120px]" : "max-w-[200px]",
              )}
            >
              <CreativeFrame
                post={post}
                rounded="rounded-xl"
                className="shadow-[0_12px_28px_-14px_rgba(17,20,15,0.35)]"
                showLoader={false}
              />
            </div>
          </div>

          {/* Copy */}
          <div
            className={cn(
              "col-span-7 sm:col-span-8 flex flex-col justify-between p-5 sm:p-6 md:p-7",
              isPrev ? "order-2 text-left" : "order-1 text-right",
            )}
          >
            <div className={cn("flex items-center gap-2", isPrev ? "" : "justify-end")}>
              <ArrowChip direction={direction} />
              <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-ink/55">
                {isPrev ? "Previous" : "Next"}
              </span>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.32em] text-ember">
                {format.label} · {getCategoryLabel(post.category)}
              </div>
              <h3 className="mt-2 font-display text-xl md:text-2xl leading-tight tracking-[-0.01em] line-clamp-2">
                {post.title}
              </h3>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function ArrowChip({ direction }) {
  const isPrev = direction === "prev";
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink/55",
        "transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)]",
        "group-hover:border-ember group-hover:bg-ember group-hover:text-canvas",
      )}
    >
      <svg
        viewBox="0 0 14 10"
        width="12"
        height="9"
        fill="none"
        className={cn(
          "transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]",
          isPrev
            ? "rotate-180 group-hover:-translate-x-0.5"
            : "group-hover:translate-x-0.5",
        )}
      >
        <path
          d="M0 5h12M8 1l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
