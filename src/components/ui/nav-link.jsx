"use client";

import Link from "next/link";
import { cn } from "@/utils/cn";

/**
 * Nav link with a creative hover: the label has a duplicate sitting below;
 * on hover both slide up together. An underline draws in from the left.
 *
 * Internal routes (starting with `/`) render as `next/link` for client-side
 * navigation and prefetching. External or mail/tel links fall back to a
 * plain anchor.
 */
export default function NavLink({ href, label, onClick, className }) {
  const isInternal = typeof href === "string" && href.startsWith("/");
  const Component = isInternal ? Link : "a";

  return (
    <Component
      href={href}
      onClick={onClick}
      className={cn(
        "group relative inline-flex h-6 items-center overflow-hidden text-sm",
        className,
      )}
    >
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full">
          {label}
        </span>
        <span className="absolute inset-0 translate-y-full text-ember transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0">
          {label}
        </span>
      </span>
      <span
        aria-hidden
        className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-ember transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
      />
    </Component>
  );
}
