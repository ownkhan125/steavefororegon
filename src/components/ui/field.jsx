"use client";

import { cn } from "@/utils/cn";

/**
 * Form primitives styled to match the campaign's existing language:
 * rounded shells, soft borders, ember focus accent. Each primitive accepts
 * a `label` and renders the underlying control with the proper `id` so the
 * label associates correctly.
 */

const baseControl =
  "block w-full bg-transparent border border-line text-ink placeholder:text-ink/40 " +
  "transition-colors duration-200 focus:outline-none focus:border-ink";

const ROUND = "rounded-2xl px-5 py-3 text-sm";

function FieldShell({ id, label, required, hint, error, className, children }) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {label && (
        <label
          htmlFor={id}
          className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55"
        >
          {label}
          {required && <span className="ml-1 text-ember">*</span>}
        </label>
      )}
      {children}
      {hint && <p className="text-[12px] text-ink/50">{hint}</p>}
      {error && <p className="text-[12px] text-ember">{error}</p>}
    </div>
  );
}

export function TextField({
  id,
  name,
  label,
  type = "text",
  placeholder,
  required,
  hint,
  error,
  className,
  ...rest
}) {
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className={cn(baseControl, ROUND)}
        {...rest}
      />
    </FieldShell>
  );
}

export function TextArea({
  id,
  name,
  label,
  placeholder,
  required,
  hint,
  error,
  rows = 4,
  className,
  ...rest
}) {
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <textarea
        id={id}
        name={name}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className={cn(baseControl, "rounded-2xl px-5 py-3 text-sm leading-relaxed resize-y")}
        {...rest}
      />
    </FieldShell>
  );
}

export function Select({
  id,
  name,
  label,
  options,
  required,
  hint,
  error,
  placeholder,
  className,
  ...rest
}) {
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <div className="relative">
        <select
          id={id}
          name={name}
          required={required}
          defaultValue=""
          className={cn(baseControl, ROUND, "appearance-none pr-12 cursor-pointer")}
          {...rest}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => {
            const value = typeof opt === "string" ? opt : opt.value;
            const text = typeof opt === "string" ? opt : opt.label;
            return (
              <option key={value} value={value}>
                {text}
              </option>
            );
          })}
        </select>
        <svg
          aria-hidden
          viewBox="0 0 12 8"
          width="12"
          height="8"
          className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-ink/40"
        >
          <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    </FieldShell>
  );
}

export function Checkbox({ id, name, label, value, required, className, ...rest }) {
  return (
    <label
      htmlFor={id}
      className={cn(
        "group inline-flex cursor-pointer items-start gap-3 rounded-2xl border border-line bg-canvas/40 px-4 py-3 text-sm leading-snug text-ink/85 transition-colors hover:border-ink/40",
        className,
      )}
    >
      <span className="relative mt-[2px] inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border border-line bg-canvas">
        <input
          id={id}
          name={name}
          type="checkbox"
          value={value}
          required={required}
          className="peer absolute inset-0 cursor-pointer appearance-none rounded-[5px]"
          {...rest}
        />
        <span className="pointer-events-none absolute inset-0 rounded-[5px] peer-checked:bg-ink" />
        <svg
          aria-hidden
          viewBox="0 0 14 10"
          width="10"
          height="8"
          className="pointer-events-none relative text-canvas opacity-0 peer-checked:opacity-100"
        >
          <path d="M1 5l4 4 8-8" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span>{label}</span>
    </label>
  );
}

export function CheckboxGroup({ label, name, options, columns = 2, required }) {
  return (
    <div className="flex flex-col gap-3">
      {label && (
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55">
          {label}
          {required && <span className="ml-1 text-ember">*</span>}
        </span>
      )}
      <div
        className={cn(
          "grid gap-2",
          columns === 2 && "grid-cols-1 sm:grid-cols-2",
          columns === 3 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
          columns === 4 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
        )}
      >
        {options.map((opt) => {
          const value = typeof opt === "string" ? opt : opt.value;
          const text = typeof opt === "string" ? opt : opt.label;
          const id = `${name}-${value.replace(/\s+/g, "-").toLowerCase()}`;
          return (
            <Checkbox key={value} id={id} name={name} value={value} label={text} />
          );
        })}
      </div>
    </div>
  );
}

export function ConsentRow({ id, name, children, required }) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-start gap-3 text-[12px] leading-relaxed text-ink/65"
    >
      <span className="relative mt-[2px] inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border border-line bg-canvas">
        <input
          id={id}
          name={name}
          type="checkbox"
          required={required}
          className="peer absolute inset-0 cursor-pointer appearance-none rounded-[5px]"
        />
        <span className="pointer-events-none absolute inset-0 rounded-[5px] peer-checked:bg-ink" />
        <svg
          aria-hidden
          viewBox="0 0 14 10"
          width="10"
          height="8"
          className="pointer-events-none relative text-canvas opacity-0 peer-checked:opacity-100"
        >
          <path d="M1 5l4 4 8-8" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span>{children}</span>
    </label>
  );
}
