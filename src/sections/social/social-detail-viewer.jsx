"use client";

import { useState } from "react";
import { motion } from "motion/react";
import SectionFrame from "@/components/animations/section-frame";
import CreativeFrame from "@/components/ui/creative-frame";
import SocialFullviewModal from "@/sections/social/social-fullview-modal";
import {
  FORMATS,
  getCategoryLabel,
  getPostFileUrl,
  getPostNumber,
} from "@/lib/social-posts";
import { fadeInUp } from "@/animations/variants";
import { cn } from "@/utils/cn";

export default function SocialDetailViewer({ post }) {
  const [openFull, setOpenFull] = useState(false);
  const format = FORMATS[post.format];
  const rawUrl = getPostFileUrl(post);

  // For story format, the preview is tall — give it a narrower column so
  // it doesn't dominate the viewport. For feed, let it claim more width.
  const previewClass = post.format === "story"
    ? "mx-auto w-full max-w-[360px] md:max-w-[420px]"
    : "mx-auto w-full max-w-[640px]";

  return (
    <SectionFrame
      eyebrow="02 / Preview"
      className="py-16 md:py-24"
      innerClassName="mx-auto max-w-[1400px]"
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">
        {/* Preview column */}
        <motion.div
          variants={fadeInUp}
          className={cn(
            "md:col-span-7",
            "relative rounded-3xl border border-line bg-canvas-deep p-4 sm:p-6 md:p-8",
          )}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-ember to-transparent"
          />
          <div className={previewClass}>
            <CreativeFrame
              post={post}
              rounded="rounded-2xl"
              className="shadow-[0_30px_60px_-25px_rgba(17,20,15,0.4)]"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.32em] text-ink/55">
              {format.width} × {format.height}px · {format.badge}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setOpenFull(true)}
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.28em] text-canvas shadow-[0_10px_24px_-12px_rgba(17,20,15,0.55)] transition-all hover:bg-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60"
              >
                <ExpandIcon />
                View full size
              </button>
              <a
                href={rawUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.28em] text-ink/75 transition-colors hover:border-ink hover:text-ember"
              >
                Open raw
                <ExternalIcon />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Meta column */}
        <motion.div
          variants={fadeInUp}
          className="md:col-span-5 md:pt-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-ink/55">
            Specification
          </span>
          <h2 className="mt-4 font-display text-2xl md:text-3xl leading-tight tracking-[-0.01em]">
            Built for the feed — and the press kit.
          </h2>

          <dl className="mt-8 divide-y divide-line border-t border-line">
            <Row k="Format" v={`${format.label} · ${format.badge}`} />
            <Row k="Canvas" v={`${format.width} × ${format.height}px`} />
            <Row k="Category" v={getCategoryLabel(post.category)} />
            <Row k="Palette" v={post.palette} />
            <Row k="Catalog №" v={`${format.label.toUpperCase()} · ${getPostNumber(post)}`} />
          </dl>

          {post.tags?.length > 0 && (
            <div className="mt-8">
              <div className="font-mono text-[10px] uppercase tracking-[0.32em] text-ink/55">
                Tags
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-line bg-canvas px-3 py-1.5 text-xs text-ink/70"
                  >
                    #{t}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="mt-10 max-w-md text-sm leading-relaxed text-ink/65">
            Every creative is delivered as a self-contained HTML file at
            its native 1080-pixel canvas — open it raw to screenshot for
            social, print to PDF for press, or hand the URL to a partner
            organization.
          </p>
        </motion.div>
      </div>

      <SocialFullviewModal
        post={post}
        open={openFull}
        onClose={() => setOpenFull(false)}
      />
    </SectionFrame>
  );
}

function Row({ k, v }) {
  return (
    <div className="grid grid-cols-3 gap-4 py-4">
      <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/50">
        {k}
      </dt>
      <dd className="col-span-2 font-display text-base leading-snug text-ink">
        {v}
      </dd>
    </div>
  );
}

function ExpandIcon() {
  return (
    <svg viewBox="0 0 14 14" width="12" height="12" fill="none" aria-hidden>
      <path
        d="M1 5V1h4M13 5V1H9M1 9v4h4M13 9v4H9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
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
