import Link from "next/link";
import { brand, nav, footerInfo } from "@/lib/content";
import Mark from "@/components/ui/mark";

export default function Footer() {
  return (
    <footer id="footer" className="relative isolate overflow-hidden bg-moss text-canvas">
      <div className="grain absolute inset-0 -z-10" />

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <Mark size={36} className="text-canvas" />
              <span className="font-display text-xl">{brand.short}</span>
            </Link>
            <p className="mt-6 max-w-sm font-display text-2xl md:text-3xl leading-tight">
              {brand.tagline}
            </p>
            <p className="mt-6 max-w-sm text-sm text-canvas/70">
              A campaign powered by Oregonians — not corporate PACs.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-canvas/50">
              Explore
            </h4>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center text-sm text-canvas/85 hover:text-ember transition-colors"
                  >
                    <span className="mr-2 h-px w-3 bg-canvas/30 transition-all duration-300 group-hover:w-6 group-hover:bg-ember" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-canvas/50">
              Reach the campaign
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-canvas/85">
              <li>{footerInfo.address}</li>
              <li>
                <a href={`tel:${footerInfo.phone.replace(/[^0-9+]/g, "")}`} className="hover:text-ember transition-colors">
                  {footerInfo.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${footerInfo.email}`} className="hover:text-ember transition-colors">
                  {footerInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-canvas/15 pt-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <p className="max-w-xl text-xs text-canvas/55 leading-relaxed">
            {footerInfo.paid}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footerInfo.legal.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="text-xs text-canvas/55 hover:text-ember transition-colors"
              >
                {l.label}
              </Link>
            ))}
            <span className="text-xs text-canvas/40">
              © {new Date().getFullYear()} {brand.name}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
