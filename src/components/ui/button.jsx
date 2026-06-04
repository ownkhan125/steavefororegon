"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "@/utils/cn";

/**
 * Two variants:
 *  - "solid"  : ember-filled, ink text. The fill slides up from below on hover
 *               (revealing a moss layer beneath).
 *  - "ghost"  : transparent with stroke. Border thickens + label slides up
 *               with an alternate-color clone behind it.
 *
 * Internal hrefs (starting with `/`) render through `next/link` for SPA
 * navigation and prefetching. External hrefs render as a motion anchor.
 */
export default function Button({
  children,
  className,
  variant = "solid",
  href,
  arrow = false,
  ...props
}) {
  const isInternalRoute = typeof href === "string" && href.startsWith("/");
  const Tag = href
    ? isInternalRoute
      ? motion(Link)
      : motion.a
    : motion.button;
  const extras = href ? { href } : { type: props.type ?? "button" };

  if (variant === "ghost") {
    return (
      <Tag
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={cn(
          "group relative inline-flex items-center justify-center overflow-hidden rounded-full",
          "px-7 py-3 text-sm font-medium tracking-wide",
          "border border-ink/30 text-ink",
          "transition-colors duration-300 hover:border-ink hover:text-canvas",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ember/60",
          className,
        )}
        {...extras}
        {...props}
      >
        <span
          aria-hidden
          className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100"
        />
        <span className="relative z-10 inline-flex items-center gap-2">
          {children}
          {arrow && <Arrow />}
        </span>
      </Tag>
    );
  }

  return (
    <Tag
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-full",
        "px-7 py-3 text-sm font-medium tracking-wide",
        "bg-ember text-canvas shadow-[0_8px_28px_-12px_rgba(182,101,29,0.55)]",
        "transition-colors duration-300 hover:text-canvas",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-ember/60",
        className,
      )}
      {...extras}
      {...props}
    >
      <span
        aria-hidden
        className="absolute inset-0 origin-bottom translate-y-full bg-moss transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0"
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        {arrow && <Arrow />}
      </span>
    </Tag>
  );
}

function Arrow() {
  return (
    <span className="relative inline-block h-[10px] w-[14px] overflow-hidden">
      <span className="absolute inset-0 inline-flex items-center transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-4">
        <svg viewBox="0 0 14 10" width="14" height="10" fill="none" aria-hidden>
          <path d="M0 5h12M8 1l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="absolute inset-0 inline-flex items-center -translate-x-4 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0">
        <svg viewBox="0 0 14 10" width="14" height="10" fill="none" aria-hidden>
          <path d="M0 5h12M8 1l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </span>
  );
}
