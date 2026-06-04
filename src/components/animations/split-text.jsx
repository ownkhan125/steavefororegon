"use client";

import { motion } from "motion/react";

const easeOut = [0.16, 1, 0.3, 1];

/**
 * Splits a string into words and reveals each piece on enter.
 *
 * Each word lives inside a clipping wrapper so its inner element can
 * rise from below. The wrapper carries vertical padding so that glyphs
 * with ascenders/descenders (g, p, y, j, capital diacritics) aren't
 * clipped when the heading uses a tight line-height. The padding is
 * compensated with a matching negative margin so visual layout is
 * unchanged.
 */
export default function SplitText({
  text,
  as: Tag = "span",
  className = "",
  splitBy = "word",
  stagger = 0.035,
  delay = 0,
  duration = 0.7,
  inView = true,
  trigger,
}) {
  const lines = Array.isArray(text) ? text : [text];

  const container = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: delay,
        staggerChildren: stagger,
      },
    },
  };

  const item = {
    hidden: { y: "110%" },
    visible: {
      y: "0%",
      transition: { duration, ease: easeOut },
    },
  };

  const animateProp = inView
    ? { whileInView: "visible", viewport: { once: true, margin: "0px 0px -5% 0px" } }
    : { animate: trigger ? "visible" : "hidden" };

  const multiLine = lines.length > 1;

  return (
    <Tag className={className}>
      {lines.map((line, lineIdx) => {
        const pieces =
          splitBy === "char" ? Array.from(line) : line.split(/(\s+)/);
        return (
          <motion.span
            key={lineIdx}
            className={multiLine ? "block" : "inline"}
            initial="hidden"
            variants={container}
            {...animateProp}
          >
            {pieces.map((piece, i) => {
              if (/^\s+$/.test(piece)) {
                return <span key={i}> </span>;
              }
              return (
                <span
                  key={i}
                  // pt/pb absorb ascender/descender; matching -mt/-mb keep
                  // the visual layout identical to the un-padded version.
                  className="inline-block overflow-hidden align-bottom pt-[0.1em] pb-[0.22em] -mt-[0.1em] -mb-[0.22em]"
                >
                  <motion.span className="inline-block" variants={item}>
                    {piece}
                  </motion.span>
                </span>
              );
            })}
          </motion.span>
        );
      })}
    </Tag>
  );
}
