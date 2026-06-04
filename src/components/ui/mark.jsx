import { cn } from "@/utils/cn";

/** Brand monogram — a simple "S/" with a slash that subtly tilts. */
export default function Mark({ className, size = 28 }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center font-display leading-none",
        className,
      )}
      style={{ fontSize: size, lineHeight: 1 }}
      aria-hidden
    >
      <span className="italic font-medium">S</span>
      <span className="ml-[1px] -mr-[2px] inline-block translate-y-[1px] rotate-[12deg] text-ember">
        /
      </span>
    </span>
  );
}
