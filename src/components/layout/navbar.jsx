"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import { nav, brand } from "@/lib/content";
import NavLink from "@/components/ui/nav-link";
import Button from "@/components/ui/button";
import Mark from "@/components/ui/mark";
import { cn } from "@/utils/cn";
import { useModals } from "@/components/providers/modal-provider";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const { openDonate } = useModals();
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 20);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close mobile menu when the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          scrolled
            ? "bg-canvas/85 backdrop-blur-md border-b border-line"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 md:h-20 md:px-10 lg:px-16">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 text-ink"
            aria-label={brand.name}
          >
            <Mark size={32} />
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-display text-base font-medium tracking-tight">
                {brand.short}
              </span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.28em] text-ink/55">
                for Oregon
              </span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-9">
            {nav.map((item) => (
              <NavLink key={item.href} href={item.href} label={item.label} />
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              onClick={openDonate}
              className="hidden md:inline-flex px-5 py-2 text-xs"
              arrow
            >
              Donate
            </Button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="md:hidden inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span
                className={cn(
                  "block h-px w-6 bg-ink transition-transform duration-400",
                  open && "translate-y-[3px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "block h-px w-6 bg-ink transition-transform duration-400",
                  open && "-translate-y-[3px] -rotate-45",
                )}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <MobileMenu
            onClose={() => setOpen(false)}
            onDonate={() => {
              setOpen(false);
              setTimeout(openDonate, 250);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function MobileMenu({ onClose, onDonate }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-40 md:hidden bg-canvas"
    >
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1, transition: { delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] } }}
        exit={{ y: -20, opacity: 0, transition: { duration: 0.25 } }}
        className="flex h-full flex-col px-6 pt-24 pb-10"
      >
        <ul className="flex flex-col gap-1">
          {nav.map((item, i) => (
            <motion.li
              key={item.href}
              initial={{ y: 20, opacity: 0 }}
              animate={{
                y: 0,
                opacity: 1,
                transition: {
                  delay: 0.18 + i * 0.05,
                  duration: 0.45,
                  ease: [0.16, 1, 0.3, 1],
                },
              }}
              className="border-b border-line"
            >
              <Link
                href={item.href}
                onClick={onClose}
                className="flex items-baseline justify-between py-5 font-display text-3xl"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-ink/40">
                  0{i + 1}
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: { delay: 0.45, duration: 0.5 },
          }}
          className="mt-auto pt-10"
        >
          <Button onClick={onDonate} arrow className="w-full">
            Donate now
          </Button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
