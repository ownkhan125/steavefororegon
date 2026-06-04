'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error('[RouteError]:', error)
  }, [error])

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center px-6">
      <div className="grain absolute inset-0 -z-10" aria-hidden />
      <div className="relative max-w-lg text-center">
        <span className="inline-flex items-center gap-3">
          <span className="block h-px w-10 bg-ember" />
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink/60">
            Something tripped
          </span>
          <span className="block h-px w-10 bg-ember" />
        </span>
        <h1 className="mt-6 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.05] tracking-[-0.02em]">
          We hit a snag on our end.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-ink/70">
          The page didn't render the way it should. Try again, or head back home and we'll get
          you to where you were going.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-ember px-7 py-3 text-sm font-medium tracking-wide text-canvas shadow-[0_8px_28px_-12px_rgba(182,101,29,0.55)] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember/60"
          >
            <span className="relative z-10">Try again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-ink/30 px-7 py-3 text-sm font-medium tracking-wide text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-canvas focus:outline-none focus-visible:ring-2 focus-visible:ring-ember/60"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  )
}
