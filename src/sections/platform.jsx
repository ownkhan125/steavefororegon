"use client";

import { motion } from "motion/react";
import { platform } from "@/lib/content";
import SectionFrame from "@/components/animations/section-frame";
import SplitText from "@/components/animations/split-text";
import { fadeInUp } from "@/animations/variants";

export default function Platform() {
  return (
    <SectionFrame
      id="platform"
      eyebrow="03 / Platform"
      className="py-24 md:py-32 lg:py-40"
      innerClassName="mx-auto max-w-[1400px]"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-end">
        <motion.div variants={fadeInUp} className="md:col-span-7">
          <span className="inline-flex items-center gap-3">
            <span className="block h-px w-10 bg-ember" />
            <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
              The platform
            </span>
          </span>
          <h2 className="mt-6 font-display text-[clamp(2rem,5vw,3.75rem)] font-medium leading-[1.1] tracking-[-0.015em]">
            <SplitText
              text={["Practical solutions.", "Real results."]}
              splitBy="word"
              stagger={0.05}
              duration={0.9}
            />
          </h2>
        </motion.div>

        <motion.p
          variants={fadeInUp}
          className="md:col-span-5 text-base md:text-[17px] leading-relaxed text-ink/70 max-w-xl"
        >
          Seven priorities, written plainly. No slogans, no donor language —
          just the work the next senator has to do.
        </motion.p>
      </div>

      <ul className="mt-16 md:mt-24 border-t border-line">
        {platform.map((item) => (
          <PlatformRow key={item.n} {...item} />
        ))}
      </ul>
    </SectionFrame>
  );
}

function PlatformRow({ n, title, body }) {
  return (
    <motion.li
      variants={fadeInUp}
      className="group relative grid grid-cols-12 gap-4 md:gap-6 items-start md:items-center border-b border-line py-7 md:py-9 cursor-pointer"
    >
      {/* Fill on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-[-1.5rem] inset-y-0 -z-10 origin-left scale-x-0 bg-moss transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
      />

      <div className="col-span-2 md:col-span-1">
        <span className="font-mono text-xs tracking-[0.3em] text-ink/55 group-hover:text-ember transition-colors duration-500">
          {n}
        </span>
      </div>

      <div className="col-span-10 md:col-span-5">
        <h3 className="font-display text-[clamp(1.4rem,2.8vw,2.25rem)] leading-[1.1] tracking-[-0.01em] text-ink group-hover:text-canvas transition-colors duration-500">
          {title}
        </h3>
      </div>

      <div className="col-start-3 md:col-start-7 col-span-10 md:col-span-5 text-[15px] leading-relaxed text-ink/70 group-hover:text-canvas/80 transition-colors duration-500">
        {body}
      </div>

      <div className="hidden md:flex md:col-span-1 justify-end">
        <span
          aria-hidden
          className="block h-2 w-2 rounded-full bg-ink/20 transition-colors duration-500 group-hover:bg-ember"
        />
      </div>
    </motion.li>
  );
}
