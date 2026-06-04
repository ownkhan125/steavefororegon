'use client'

import { useState } from 'react'
import Image from 'next/image'

import { motion } from 'motion/react'

import Button from './button'
import Modal from './modal'

export default function EventModal({ open, event, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!event) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const reset = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    onClose?.();
  };

  return (
    <Modal
      open={open}
      onClose={reset}
      eyebrow={`${event.date} · ${event.time}`}
      title={event.title}
      size="lg"
    >
      <div className="grid md:grid-cols-5 gap-6 items-start">
        <div className="md:col-span-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line bg-canvas-soft">
            <Image
              src={event.image}
              alt={event.where}
              fill
              sizes="(min-width: 768px) 240px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 text-canvas">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-canvas/75">
                {event.date}
              </div>
              <div className="mt-1 font-display text-xl leading-tight">
                {event.where}
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-3">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <p className="text-sm text-ink/70 leading-relaxed">
                Reserve your seat. We'll send a confirmation, a parking note,
                and a reminder the morning of.
              </p>

              <div className="space-y-3">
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

              <div className="flex items-center gap-3">
                <Button type="submit" arrow>
                  RSVP
                </Button>
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45">
                  Free · {event.where}
                </span>
              </div>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="py-4"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-ember text-canvas">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
                  <path
                    d="M5 12.5l4 4 10-10"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h4 className="mt-5 font-display text-xl">
                You're on the list.
              </h4>
              <p className="mt-2 text-sm text-ink/70 leading-relaxed">
                Check your inbox for the confirmation. See you in{" "}
                {event.where}.
              </p>
              <div className="mt-5">
                <Button onClick={reset} variant="ghost">
                  Done
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </Modal>
  );
}
