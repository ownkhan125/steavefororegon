"use client";

import { motion } from "motion/react";
import { fadeInUp } from "@/animations/variants";

/**
 * Generic in-view reveal wrapper. Use `variants` to override.
 * When nested inside a parent with `whileInView`/variants tree,
 * pass `inherit` to opt out of its own viewport detection.
 */
export default function Reveal({
  children,
  variants = fadeInUp,
  inherit = false,
  className,
  as: Tag = motion.div,
  ...rest
}) {
  const Component = Tag;

  if (inherit) {
    return (
      <Component variants={variants} className={className} {...rest}>
        {children}
      </Component>
    );
  }

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      variants={variants}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  );
}
