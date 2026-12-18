import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost" | "text";
  external?: boolean;
  className?: string;
  onClick?: () => void;
};

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 12"
      aria-hidden="true"
      className={`h-3 w-5 shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      <path d="M0 6h18M13 1l5 5-5 5" />
    </svg>
  );
}

/** Squared, editorial call-to-action. External links open Instagram in a new tab. */
export function CTA({ href, children, variant = "solid", external, className = "", onClick }: Props) {
  const base =
    "group relative inline-flex items-center gap-4 overflow-hidden text-[0.72rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-500";
  const styles = {
    solid:
      "bg-lime px-6 py-4 text-obsidian hover:text-obsidian",
    ghost:
      "border border-bone/25 px-6 py-4 text-bone hover:border-bone/60",
    text: "py-2 text-bone hover:text-lime",
  }[variant];

  return (
    <a
      href={href}
      onClick={onClick}
      className={`${base} ${styles} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {variant === "solid" && (
        <span
          aria-hidden="true"
          className="absolute inset-0 origin-left scale-x-0 bg-bone transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-x-100"
        />
      )}
      <span className="relative">{children}</span>
      <Arrow className="relative transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-1.5" />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
