"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SectionFrame from "@/components/animations/section-frame";
import SocialCard from "@/sections/social/social-card";
import { posts as ALL_POSTS, CATEGORIES, FORMATS } from "@/lib/social-posts";
import { fadeInUp } from "@/animations/variants";
import { cn } from "@/utils/cn";

const FORMAT_FILTERS = [
  { id: "all", label: "All formats" },
  { id: "feed", label: FORMATS.feed.label },
  { id: "story", label: FORMATS.story.label },
];

export default function SocialGallery() {
  const [category, setCategory] = useState("all");
  const [format, setFormat] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_POSTS.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (format !== "all" && p.format !== format) return false;
      if (!q) return true;
      const haystack = [
        p.title,
        p.description,
        p.palette,
        p.category,
        p.format,
        ...(p.tags ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [category, format, query]);

  const categoryCounts = useMemo(() => {
    const counts = { all: ALL_POSTS.length };
    for (const c of CATEGORIES) {
      counts[c.id] = ALL_POSTS.filter(
        (p) =>
          p.category === c.id &&
          (format === "all" || p.format === format),
      ).length;
    }
    counts.all = ALL_POSTS.filter(
      (p) => format === "all" || p.format === format,
    ).length;
    return counts;
  }, [format]);

  const reset = () => {
    setCategory("all");
    setFormat("all");
    setQuery("");
  };

  return (
    <SectionFrame
      id="library"
      eyebrow="01 / Library"
      className="py-20 md:py-28"
      innerClassName="mx-auto max-w-[1400px]"
    >
      <motion.div
        variants={fadeInUp}
        className="flex flex-wrap items-end justify-between gap-6"
      >
        <div>
          <span className="inline-flex items-center gap-3">
            <span className="block h-px w-10 bg-ember" />
            <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
              The library
            </span>
          </span>
          <h2 className="mt-5 font-display text-[clamp(1.8rem,4.5vw,3rem)] leading-[1.1] tracking-[-0.015em]">
            Every creative, ready for the feed.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-ink/70">
          Filter by format, browse a category, or search by title, palette, or
          tag. Click any cover to open the full-resolution creative.
        </p>
      </motion.div>

      <motion.div variants={fadeInUp} className="mt-12">
        <Toolbar
          query={query}
          onQuery={setQuery}
          format={format}
          onFormat={setFormat}
        />
        <CategoryRail
          category={category}
          onCategory={setCategory}
          counts={categoryCounts}
        />
      </motion.div>

      <motion.div
        variants={fadeInUp}
        className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-6"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-ink/55">
          <span className="text-ink">{filtered.length}</span>
          {" "}
          {filtered.length === 1 ? "creative" : "creatives"}
          {(category !== "all" || format !== "all" || query) && " — filtered"}
        </p>
        {(category !== "all" || format !== "all" || query) && (
          <button
            type="button"
            onClick={reset}
            className="font-mono text-[10px] uppercase tracking-[0.32em] text-ink/55 transition-colors hover:text-ember"
          >
            Reset filters
          </button>
        )}
      </motion.div>

      {filtered.length === 0 ? (
        <EmptyState onReset={reset} />
      ) : (
        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -5% 0px" }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.05, delayChildren: 0.05 },
            },
          }}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.li
                key={p.slug}
                layout
                variants={fadeInUp}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10, transition: { duration: 0.18 } }}
              >
                <SocialCard post={p} index={i} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </SectionFrame>
  );
}

function Toolbar({ query, onQuery, format, onFormat }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-stretch">
      <label className="relative flex-1">
        <span className="sr-only">Search creatives</span>
        <SearchIcon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search by title, palette, or tag…"
          className={cn(
            "w-full rounded-full border border-line bg-canvas pl-11 pr-5 py-3.5 text-sm text-ink",
            "placeholder:text-ink/40 transition-colors",
            "hover:border-ink/30 focus:border-ember focus:outline-none focus:ring-2 focus:ring-ember/30",
          )}
        />
        {query && (
          <button
            type="button"
            onClick={() => onQuery("")}
            aria-label="Clear search"
            className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-6 w-6 items-center justify-center rounded-full border border-line text-ink/55 transition-colors hover:border-ink hover:text-ember"
          >
            <svg viewBox="0 0 10 10" width="8" height="8" fill="none">
              <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </label>

      <div
        role="tablist"
        aria-label="Filter by format"
        className="inline-flex items-center self-start rounded-full border border-line bg-canvas p-1 md:self-auto"
      >
        {FORMAT_FILTERS.map((f) => {
          const active = format === f.id;
          return (
            <button
              key={f.id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => onFormat(f.id)}
              className={cn(
                "relative rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.28em] transition-colors",
                active ? "text-canvas" : "text-ink/60 hover:text-ink",
              )}
            >
              {active && (
                <motion.span
                  layoutId="format-pill"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{f.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CategoryRail({ category, onCategory, counts }) {
  const items = [{ id: "all", label: "All categories" }, ...CATEGORIES];
  return (
    <div className="mt-5 -mx-6 overflow-x-auto px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0">
      <div role="tablist" aria-label="Filter by category" className="flex w-max gap-2">
        {items.map((c) => {
          const active = category === c.id;
          const count = counts[c.id] ?? 0;
          const disabled = count === 0 && c.id !== "all";
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={active}
              type="button"
              disabled={disabled}
              onClick={() => onCategory(c.id)}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs transition-all",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60",
                active
                  ? "border-ember bg-ember/10 text-ink"
                  : "border-line bg-canvas text-ink/70 hover:border-ink/30 hover:text-ink",
                disabled && "opacity-40 cursor-not-allowed",
              )}
            >
              <span>{c.label}</span>
              <span
                className={cn(
                  "font-mono text-[9px] tracking-[0.2em]",
                  active ? "text-ember" : "text-ink/45",
                )}
              >
                {String(count).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function EmptyState({ onReset }) {
  return (
    <div className="mt-16 rounded-3xl border border-dashed border-line bg-canvas-soft/40 px-6 py-20 text-center">
      <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-ink/55">
        No matches
      </span>
      <h3 className="mt-4 font-display text-2xl tracking-[-0.01em]">
        Nothing in the library fits that combination.
      </h3>
      <p className="mt-3 mx-auto max-w-md text-sm leading-relaxed text-ink/65">
        Try a different category, switch the format toggle, or clear the
        search query to see every creative in the library.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink/30 px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-ember hover:text-ember"
      >
        Reset filters
      </button>
    </div>
  );
}

function SearchIcon({ className }) {
  return (
    <svg
      viewBox="0 0 18 18"
      width="16"
      height="16"
      fill="none"
      className={className}
      aria-hidden
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M12.5 12.5L16 16"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
