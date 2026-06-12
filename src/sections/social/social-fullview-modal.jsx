"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import CreativeFrame from "@/components/ui/creative-frame";
import { FORMATS, getPostFileUrl } from "@/lib/social-posts";

/**
 * Full-bleed viewer for a single creative. The frame is sized to fit
 * the viewport while preserving the native aspect ratio — never crops.
 *
 * Uses a CSS clamp on width so a feed (1:1) opens larger on wide
 * screens, while a story (9:16) reserves enough vertical room to never
 * clip on a phone.
 */
export default function SocialFullviewModal({ post, open, onClose }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const { body, documentElement: html } = document;
    const prevBody = body.style.overflow;
    const prevHtml = html.style.overflow;
    body.style.overflow = "hidden";
    html.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      body.style.overflow = prevBody;
      html.style.overflow = prevHtml;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!post || !mounted) return null;
  const format = FORMATS[post.format];

  // Portal to body — the modal lives inside a SectionFrame that creates
  // a stacking context (Tailwind `isolate`), which would otherwise trap
  // the modal behind the fixed navbar.
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${post.title} — full view`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex flex-col"
          onClick={onClose}
        >
          <span
            aria-hidden
            className="absolute inset-0 bg-ink/85 backdrop-blur-md"
          />

          {/* Top bar */}
          <div className="relative z-10 flex items-center justify-between gap-4 border-b border-canvas/10 px-6 py-4 text-canvas md:px-10">
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase tracking-[0.32em] text-canvas/55">
                {format.label} · {format.badge}
              </div>
              <div className="mt-1 truncate font-display text-base md:text-lg">
                {post.title}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <a
                href={getPostFileUrl(post)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="hidden sm:inline-flex items-center gap-2 rounded-full border border-canvas/25 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.28em] text-canvas/85 transition-colors hover:border-ember hover:text-ember"
              >
                Open raw
                <ExternalIcon />
              </a>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close full view"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-canvas/25 text-canvas/85 transition-all hover:border-ember hover:bg-ember hover:text-canvas"
              >
                <svg viewBox="0 0 14 14" width="14" height="14" fill="none">
                  <path
                    d="M1 1l12 12M13 1L1 13"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ type: "spring", stiffness: 220, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 flex flex-1 items-center justify-center px-4 py-6 md:px-10 md:py-8"
          >
            <div
              className="relative w-full"
              style={{
                aspectRatio: format.aspect,
                maxWidth:
                  post.format === "story"
                    ? "min(440px, 50vh * 9 / 16, 100%)"
                    : "min(900px, 78vh, 100%)",
                maxHeight:
                  post.format === "story"
                    ? "min(82vh, 100%)"
                    : "min(78vh, 100%)",
              }}
            >
              <CreativeFrame
                post={post}
                interactive
                rounded="rounded-3xl"
                className="shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)]"
              />
            </div>
          </motion.div>

          {/* Bottom info bar */}
          <div className="relative z-10 flex items-center justify-between gap-4 border-t border-canvas/10 px-6 py-4 text-canvas/75 md:px-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.32em]">
              {format.width} × {format.height}px · native
            </p>
            <p className="hidden md:block font-mono text-[10px] uppercase tracking-[0.32em] text-canvas/55">
              ESC to close · click backdrop to dismiss
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 10 10" width="10" height="10" fill="none" aria-hidden>
      <path
        d="M3 1h6v6M9 1L3 7"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
