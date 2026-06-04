"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/utils/cn";

/**
 * Reusable modal. Controlled via `open` + `onClose`.
 *
 * Behavior:
 *  - Backdrop animates in/out, dialog card spring-scales in from below.
 *  - Esc closes.
 *  - Click on backdrop closes (the card stops propagation).
 *  - Body + html scroll is locked while open; overflowing content scrolls
 *    inside the card (header stays put, body region scrolls).
 *  - Focus moves into the dialog when opened, with the close button as the
 *    initial focus target.
 */
export default function Modal({ open, onClose, title, eyebrow, children, size = "md" }) {
  const closeBtn = useRef(null);

  useEffect(() => {
    if (!open) return;
    const { body, documentElement: html } = document;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPaddingRight = body.style.paddingRight;
    const prevHtmlOverflow = html.style.overflow;

    // Reserve scrollbar width so the page doesn't shift when we hide it.
    const scrollbarWidth = window.innerWidth - html.clientWidth;
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }
    body.style.overflow = "hidden";
    html.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", onKey);

    const t = setTimeout(() => closeBtn.current?.focus(), 80);

    return () => {
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevBodyPaddingRight;
      html.style.overflow = prevHtmlOverflow;
      document.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-end justify-center md:items-center md:p-6"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div
            aria-hidden
            className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
          />

          {/* Card */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "relative z-10 flex w-full flex-col overflow-hidden rounded-t-3xl border border-line bg-canvas text-ink shadow-2xl",
              "max-h-[92dvh] md:max-h-[88dvh] md:rounded-3xl",
              size === "sm" && "md:max-w-md",
              size === "md" && "md:max-w-lg",
              size === "lg" && "md:max-w-2xl",
              size === "xl" && "md:max-w-3xl",
            )}
          >
            {/* Ember band at top */}
            <span
              aria-hidden
              className="block h-1 w-full shrink-0 bg-gradient-to-r from-ember via-ember-bright to-ember"
            />

            {/* Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 px-6 pt-6 md:px-8 md:pt-8">
              <div className="min-w-0">
                {eyebrow && (
                  <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55">
                    {eyebrow}
                  </div>
                )}
                {title && (
                  <h3 className="mt-2 font-display text-2xl leading-tight tracking-[-0.01em] md:text-3xl">
                    {title}
                  </h3>
                )}
              </div>
              <button
                ref={closeBtn}
                type="button"
                onClick={onClose}
                className="group inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink/70 transition-all hover:border-ink hover:bg-ink hover:text-canvas focus:outline-none focus-visible:ring-2 focus-visible:ring-ember/60"
                aria-label="Close"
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

            {/* Scrollable body */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-8 pt-6 md:px-8">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
