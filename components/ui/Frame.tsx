import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  src?: string | null;
  alt?: string;
  label: string;
  note: string;
  index?: string;
  className?: string;
  children?: ReactNode;
  sizes?: string;
};

function Corners() {
  const c = "absolute h-3 w-3 border-lime/50";
  return (
    <>
      <span className={`${c} left-3 top-3 border-l border-t`} />
      <span className={`${c} right-3 top-3 border-r border-t`} />
      <span className={`${c} bottom-3 left-3 border-b border-l`} />
      <span className={`${c} bottom-3 right-3 border-b border-r`} />
    </>
  );
}

/**
 * Art-directed image slot. With `src` it renders the approved photo with a
 * cinematic grade; without it, a clearly-labelled placeholder that still
 * describes the intended shot.
 */
export function Frame({ src, alt = "", label, note, index, className = "", children, sizes = "(min-width: 1024px) 50vw, 100vw" }: Props) {
  if (src) {
    return (
      <div className={`relative overflow-hidden bg-graphite ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover contrast-[1.08] saturate-[0.85] transition-transform duration-[1.6s] ease-[var(--ease-expo)] group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent" />
        {children}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${label} — ${note}`}
      className={`sweep hatch relative overflow-hidden bg-graphite ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgb(244_244_239/0.07),transparent_60%)]" />
      {children}
      <Corners />
      {index && (
        <span className="eyebrow absolute right-6 top-6 text-steel/70">{index}</span>
      )}
      <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-lime/80">{label}</p>
          <p className="mt-1.5 max-w-[28ch] text-[0.8rem] leading-snug text-steel">{note}</p>
        </div>
        <p className="eyebrow hidden shrink-0 text-steel/50 sm:block">Photo pending</p>
      </div>
    </div>
  );
}
