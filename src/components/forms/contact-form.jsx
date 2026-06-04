"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Button from "@/components/ui/button";
import { TextField, TextArea, ConsentRow } from "@/components/ui/field";

export default function ContactForm() {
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
        className="rounded-3xl border border-line bg-canvas-soft/60 p-8 md:p-10"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-ember text-canvas">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden>
            <path d="M5 12.5l4 4 10-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="mt-5 font-display text-2xl md:text-3xl tracking-[-0.01em]">
          Your message is on its way.
        </h3>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink/70">
          A real person from the campaign will reply within two business days. If it's urgent, call us at (503) 555-0142.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <TextField id="c-first" name="firstName" label="First name" placeholder="Jamie" required autoComplete="given-name" />
        <TextField id="c-last" name="lastName" label="Last name" placeholder="Anderson" required autoComplete="family-name" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <TextField id="c-email" name="email" type="email" label="Email" placeholder="you@oregon.com" required autoComplete="email" />
        <TextField id="c-phone" name="phone" type="tel" label="Phone (optional)" placeholder="(503) 555-1234" autoComplete="tel" />
      </div>

      <TextArea
        id="c-message"
        name="message"
        label="Message"
        placeholder="How can the campaign help?"
        rows={6}
        required
      />

      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-canvas/50 p-5">
        <ConsentRow id="c-sms-updates" name="sms_updates">
          Yes, I'd like to receive occasional text message updates from the
          campaign. Message and data rates may apply. Reply STOP to opt out.
        </ConsentRow>
        <ConsentRow id="c-sms-promo" name="sms_promo">
          Send me invitations to volunteer trainings and house parties in my county.
        </ConsentRow>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-[11px] leading-relaxed text-ink/55 md:max-w-sm">
          By submitting you agree to our privacy policy. We never share your contact information with third parties.
        </p>
        <Button type="submit" arrow>
          Send message
        </Button>
      </div>
    </form>
  );
}
