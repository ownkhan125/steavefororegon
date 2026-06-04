"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Button from "@/components/ui/button";
import {
  TextField,
  TextArea,
  Select,
  CheckboxGroup,
  ConsentRow,
} from "@/components/ui/field";
import { volunteerPage } from "@/lib/content";

export default function VolunteerForm() {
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
          Welcome to the team.
        </h3>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink/70">
          A county field organizer will reach out within 48 hours with next steps. Save{" "}
          <a href="mailto:team@steavefororegon.com" className="text-ember underline-offset-4 hover:underline">
            team@steavefororegon.com
          </a>{" "}
          to your contacts so we don't end up in your spam folder.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <Fieldset label="Your information">
        <div className="grid gap-4 md:grid-cols-2">
          <TextField id="v-first" name="firstName" label="First name" placeholder="Jamie" required autoComplete="given-name" />
          <TextField id="v-last" name="lastName" label="Last name" placeholder="Anderson" required autoComplete="family-name" />
          <TextField id="v-email" name="email" type="email" label="Email" placeholder="you@oregon.com" required autoComplete="email" />
          <TextField id="v-phone" name="phone" type="tel" label="Phone" placeholder="(503) 555-1234" autoComplete="tel" />
          <TextField id="v-zip" name="zipCode" label="ZIP code" placeholder="97XXX" autoComplete="postal-code" />
          <Select
            id="v-county"
            name="county"
            label="County"
            placeholder="Select your county"
            options={volunteerPage.counties}
          />
        </div>
      </Fieldset>

      <Fieldset label="About you">
        <div className="grid gap-4 md:grid-cols-2">
          <Select
            id="v-region"
            name="region"
            label="Region"
            placeholder="Select a region"
            required
            options={volunteerPage.regions}
          />
          <Select
            id="v-voter"
            name="registeredVoter"
            label="Registered to vote"
            placeholder="Select an option"
            required
            options={[
              { value: "yes", label: "Yes, I'm registered" },
              { value: "no", label: "Not yet — please help me register" },
              { value: "unsure", label: "I'm not sure" },
            ]}
          />
          <Select
            id="v-experience"
            name="campaignExperience"
            label="Campaign experience"
            placeholder="Pick the closest match"
            required
            options={[
              { value: "none", label: "First-time volunteer" },
              { value: "some", label: "A little — local races" },
              { value: "lots", label: "I've worked campaigns before" },
              { value: "pro", label: "I work in politics professionally" },
            ]}
            className="md:col-span-2"
          />
        </div>
      </Fieldset>

      <Fieldset label="How you'd like to help" hint="Pick everything that sounds interesting — a field organizer will help match you to a shift.">
        <CheckboxGroup
          label="Interests"
          name="interests"
          required
          columns={3}
          options={volunteerPage.interestOptions}
        />
      </Fieldset>

      <Fieldset label="When you're free">
        <Select
          id="v-availability"
          name="availability"
          label="Typical availability"
          placeholder="Choose your most common window"
          required
          options={volunteerPage.availabilityOptions}
        />
      </Fieldset>

      <Fieldset label="Issues and notes">
        <TextArea
          id="v-issues"
          name="issues"
          label="Which issues motivate you?"
          placeholder="Forest policy, small business, schools, housing — anything that pulled you to this campaign."
          required
          rows={4}
        />
        <TextArea
          id="v-notes"
          name="anythingElse"
          label="Anything else we should know? (optional)"
          placeholder="Skills, availability notes, languages, mobility needs, etc."
          rows={3}
        />
      </Fieldset>

      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-canvas/50 p-5">
        <ConsentRow id="v-sms" name="sms_updates">
          Send me text-message updates about volunteer shifts in my county.
          Message and data rates may apply. Reply STOP to opt out.
        </ConsentRow>
        <ConsentRow id="v-consent" name="data_consent" required>
          I understand my contact information will be used by the campaign to coordinate volunteer activity, and not shared with third parties. <span className="text-ember">*</span>
        </ConsentRow>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-[11px] leading-relaxed text-ink/55 md:max-w-md">
          Required fields are marked with an asterisk. The campaign will use this information only to coordinate your volunteer involvement.
        </p>
        <Button type="submit" arrow>
          Sign up to volunteer
        </Button>
      </div>
    </form>
  );
}

function Fieldset({ label, hint, children }) {
  return (
    <fieldset className="space-y-5">
      <legend className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55">
        {label}
      </legend>
      {hint && <p className="text-[12px] leading-relaxed text-ink/55 -mt-2">{hint}</p>}
      {children}
    </fieldset>
  );
}
