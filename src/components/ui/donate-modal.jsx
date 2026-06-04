"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Modal from "./modal";
import Button from "./button";
import { cn } from "@/utils/cn";

const AMOUNTS = [25, 50, 100, 250, 500];

export default function DonateModal({ open, onClose }) {
  const [amount, setAmount] = useState(50);
  const [custom, setCustom] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const reset = () => {
    setSubmitted(false);
    setAmount(50);
    setCustom("");
    setName("");
    setEmail("");
    onClose?.();
  };

  return (
    <Modal
      open={open}
      onClose={reset}
      eyebrow="Support the campaign"
      title="Chip in to Steave for Oregon"
      size="lg"
    >
      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-7">
          <p className="text-sm leading-relaxed text-ink/70">
            Every dollar comes from real Oregonians. No PACs, no corporations —
            just neighbors funding a serious campaign.
          </p>

          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55">
              Select amount
            </span>
            <div className="mt-4 grid grid-cols-3 md:grid-cols-5 gap-2">
              {AMOUNTS.map((a) => (
                <motion.button
                  type="button"
                  key={a}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setAmount(a);
                    setCustom("");
                  }}
                  className={cn(
                    "rounded-full border px-4 py-3 text-sm font-medium transition-colors",
                    amount === a && !custom
                      ? "bg-ink text-canvas border-ink"
                      : "border-line hover:border-ink",
                  )}
                >
                  ${a}
                </motion.button>
              ))}
              <div className="col-span-3 md:col-span-5 mt-2">
                <label className="relative block">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45">
                    Custom $
                  </span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min="1"
                    value={custom}
                    onChange={(e) => {
                      setCustom(e.target.value);
                      setAmount(0);
                    }}
                    placeholder="Other amount"
                    className="w-full rounded-full border border-line bg-transparent pl-28 pr-5 py-3 text-sm placeholder:text-ink/40 focus:outline-none focus:border-ink"
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              required
              className="w-full rounded-full border border-line bg-transparent px-5 py-3 text-sm placeholder:text-ink/40 focus:outline-none focus:border-ink"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              required
              className="w-full rounded-full border border-line bg-transparent px-5 py-3 text-sm placeholder:text-ink/40 focus:outline-none focus:border-ink"
            />
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-[11px] text-ink/55 leading-relaxed max-w-sm">
              By contributing you agree this is a personal contribution from
              your own funds. Federal limits apply.
            </p>
            <Button type="submit" arrow>
              Contribute ${custom || amount}
            </Button>
          </div>
        </form>
      ) : (
        <ThankYou amount={custom || amount} onClose={reset} />
      )}
    </Modal>
  );
}

function ThankYou({ amount, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="text-center py-4"
    >
      <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-ember text-canvas">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none">
          <path
            d="M5 12.5l4 4 10-10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h4 className="mt-6 font-display text-2xl">Thank you — for real.</h4>
      <p className="mt-3 text-sm text-ink/70 max-w-sm mx-auto leading-relaxed">
        Your ${amount} contribution to the campaign will be processed on the
        next page. We mean it: every dollar matters.
      </p>
      <div className="mt-7">
        <Button onClick={onClose}>Close</Button>
      </div>
    </motion.div>
  );
}
