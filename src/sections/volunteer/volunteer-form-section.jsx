"use client";

import { motion } from "motion/react";
import SectionFrame from "@/components/animations/section-frame";
import SplitText from "@/components/animations/split-text";
import VolunteerForm from "@/components/forms/volunteer-form";
import { fadeInUp } from "@/animations/variants";

export default function VolunteerFormSection({ data }) {
  return (
    <SectionFrame
      eyebrow="02 / Sign up"
      className="py-24 md:py-32"
      innerClassName="mx-auto max-w-[1400px]"
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-10 lg:gap-14">
        <div className="md:col-span-4">
          <motion.div variants={fadeInUp}>
            <span className="inline-flex items-center gap-3">
              <span className="block h-px w-10 bg-ember" />
              <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
                {data.eyebrow}
              </span>
            </span>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,4.5vw,3.25rem)] leading-[1.08] tracking-[-0.015em]">
              <SplitText text={data.title} splitBy="word" stagger={0.035} duration={0.65} />
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/70">
              {data.body}
            </p>

            <div className="mt-10 rounded-3xl border border-line bg-canvas-soft/60 p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55">
                Need a hand?
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink/70 break-words">
                Email{" "}
                <a
                  href="mailto:team@steavefororegon.com"
                  className="text-ember underline-offset-4 hover:underline break-all"
                >
                  team@steavefororegon.com
                </a>{" "}
                or call (503) 555-0142 and ask for the volunteer desk.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div variants={fadeInUp} className="md:col-span-8">
          <div className="rounded-3xl border border-line bg-canvas p-7 md:p-10 shadow-xl shadow-black/5">
            <VolunteerForm />
          </div>
        </motion.div>
      </div>
    </SectionFrame>
  );
}
