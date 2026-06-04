"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Button from "@/components/ui/button";
import { TextField, ConsentRow } from "@/components/ui/field";

export default function RsvpForm({ event }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-3xl border border-line bg-canvas-soft/60 p-7 md:p-8"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-ember text-canvas">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden>
            <path d="M5 12.5l4 4 10-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="mt-5 font-display text-2xl tracking-[-0.01em]">
          You're on the list.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink/70">
          A confirmation is on its way to your inbox along with a parking note and a reminder the morning of the event.
        </p>
        {event && (
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45">
            {event.fullDate} · {event.where}
          </p>
        )}
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <TextField id="r-first" name="firstName" label="First name" placeholder="Jamie" required autoComplete="given-name" />
        <TextField id="r-last" name="lastName" label="Last name" placeholder="Anderson" required autoComplete="family-name" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <TextField id="r-email" name="email" type="email" label="Email" placeholder="you@oregon.com" required autoComplete="email" />
        <TextField id="r-phone" name="phone" type="tel" label="Phone (optional)" placeholder="(503) 555-1234" autoComplete="tel" />
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-canvas/50 p-5">
        <ConsentRow id="r-reminder" name="reminder">
          Text me a reminder the morning of the event.
        </ConsentRow>
        <ConsentRow id="r-updates" name="sms_updates">
          Send me future event invitations in my county.
        </ConsentRow>
      </div>

      <Button type="submit" arrow className="w-full md:w-auto">
        Confirm RSVP
      </Button>
    </form>
  );
}
