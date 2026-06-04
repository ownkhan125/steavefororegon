export default function Loading() {
  return (
    <main
      role="status"
      aria-live="polite"
      className="relative flex min-h-screen w-full items-center justify-center px-6"
    >
      <div className="grain absolute inset-0 -z-10" aria-hidden />
      <div className="flex flex-col items-center text-center">
        <span className="ember-pulse inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-canvas">
          <span className="block h-2 w-2 rounded-full bg-ember" />
        </span>
        <span className="mt-6 font-mono text-[10px] uppercase tracking-[0.32em] text-ink/55">
          Loading
        </span>
        <span className="mt-2 font-display text-lg text-ink/80">
          One moment&hellip;
        </span>
      </div>
    </main>
  )
}
