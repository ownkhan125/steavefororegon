"use client";

import { motion } from "motion/react";
import {
  sectionContainer,
  lineDraw,
  lineDrawY,
  cornerDraw,
} from "@/animations/variants";
import { cn } from "@/utils/cn";

/**
 * Wraps a section with animated frame lines. When the section scrolls
 * into view, the four border lines draw in first, then children render
 * (their stagger is controlled by sectionContainer).
 *
 * Pair this with motion children that consume `variants` so they
 * inherit the parent's "visible" state on the correct cadence.
 */
export default function SectionFrame({
  id,
  className,
  innerClassName,
  children,
  frame = true,
  corners = true,
  eyebrow,
  lineColor = "bg-line",
  cornerColor = "bg-ember",
}) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      variants={sectionContainer}
      className={cn(
        "relative isolate w-full px-6 md:px-10 lg:px-16",
        className,
      )}
    >
      {frame && (
        <>
          <motion.span
            aria-hidden
            variants={lineDraw}
            style={{ originX: 0 }}
            className={cn("absolute left-0 right-0 top-0 h-px", lineColor)}
          />
          <motion.span
            aria-hidden
            variants={lineDraw}
            style={{ originX: 1 }}
            className={cn("absolute left-0 right-0 bottom-0 h-px", lineColor)}
          />
          <motion.span
            aria-hidden
            variants={lineDrawY}
            style={{ originY: 0 }}
            className={cn(
              "absolute top-0 bottom-0 left-0 w-px hidden md:block",
              lineColor,
            )}
          />
          <motion.span
            aria-hidden
            variants={lineDrawY}
            style={{ originY: 1 }}
            className={cn(
              "absolute top-0 bottom-0 right-0 w-px hidden md:block",
              lineColor,
            )}
          />
        </>
      )}

      {corners && (
        <>
          <motion.span
            aria-hidden
            variants={cornerDraw}
            className={cn(
              "absolute -top-[3px] -left-[3px] h-[7px] w-[7px] rounded-full hidden md:block",
              cornerColor,
            )}
          />
          <motion.span
            aria-hidden
            variants={cornerDraw}
            className={cn(
              "absolute -top-[3px] -right-[3px] h-[7px] w-[7px] rounded-full hidden md:block",
              cornerColor,
            )}
          />
          <motion.span
            aria-hidden
            variants={cornerDraw}
            className={cn(
              "absolute -bottom-[3px] -left-[3px] h-[7px] w-[7px] rounded-full hidden md:block",
              cornerColor,
            )}
          />
          <motion.span
            aria-hidden
            variants={cornerDraw}
            className={cn(
              "absolute -bottom-[3px] -right-[3px] h-[7px] w-[7px] rounded-full hidden md:block",
              cornerColor,
            )}
          />
        </>
      )}

      {eyebrow && (
        <motion.span
          variants={cornerDraw}
          className="absolute top-6 right-6 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/40 hidden md:block"
        >
          {eyebrow}
        </motion.span>
      )}

      <div className={cn("relative", innerClassName)}>{children}</div>
    </motion.section>
  );
}
