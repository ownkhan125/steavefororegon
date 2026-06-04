import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center px-6">
      <div className="grain absolute inset-0 -z-10" aria-hidden />
      <div className="relative max-w-lg text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-ember">
          404
        </span>
        <h1 className="mt-4 font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] tracking-[-0.02em]">
          That trail doesn't lead anywhere.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-ink/70">
          The page you were looking for isn't on the map. The links below will get you back to
          familiar ground.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-ember px-7 py-3 text-sm font-medium tracking-wide text-canvas shadow-[0_8px_28px_-12px_rgba(182,101,29,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember/60"
          >
            Back to home
          </Link>
          <Link
            href="/events"
            className="inline-flex items-center justify-center rounded-full border border-ink/30 px-7 py-3 text-sm font-medium tracking-wide text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-canvas"
          >
            See events
          </Link>
        </div>
      </div>
    </main>
  )
}
