import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * Project card "media". If a real screenshot (image_url) is set it's used;
 * otherwise we render a deliberate editorial "title plate" — the project title
 * fills the frame over a slate gradient + blueprint grid, so it always reads as
 * a designed cover, never an empty/missing image. Drop a real screenshot in via
 * the admin (image_url) to replace it.
 */
export function ProjectCover({
  title,
  category,
  index,
  techCount,
  imageUrl,
  className,
  priority = false,
}: {
  title: string;
  category: string;
  index: number;
  techCount?: number;
  imageUrl?: string | null;
  className?: string;
  priority?: boolean;
}) {
  const nn = String(index).padStart(2, "0");
  const lift = 17 + (index % 3) * 5;

  if (imageUrl) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image
          src={imageUrl}
          alt={`${title} preview`}
          fill
          sizes="(max-width: 768px) 100vw, 600px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          priority={priority}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b111c]/75 to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex flex-col justify-between overflow-hidden p-5 sm:p-6",
        className,
      )}
      style={{
        backgroundImage: `linear-gradient(150deg, hsl(243 48% ${lift}%), hsl(245 55% 7%))`,
      }}
    >
      {/* editor grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(hsl(239 85% 84% / 0.10) 1px, transparent 1px), linear-gradient(90deg, hsl(239 85% 84% / 0.10) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* indigo glow + giant watermark numeral for depth */}
      <div
        aria-hidden
        className="absolute -right-8 -top-10 h-44 w-44 rounded-full blur-2xl"
        style={{ background: "hsl(258 85% 64% / 0.34)" }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-6 -right-1 font-display text-[7.5rem] font-semibold leading-none text-white/[0.07] sm:text-[10rem]"
      >
        {nn}
      </span>
      {/* drafting corner ticks */}
      <span className="absolute left-3 top-3 h-3.5 w-3.5 border-l border-t border-white/25" />
      <span className="absolute bottom-3 right-3 h-3.5 w-3.5 border-b border-r border-white/25" />

      {/* top row */}
      <div className="relative flex items-center justify-between">
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-[hsl(239_90%_82%)]">
          {category}
        </span>
        <span className="font-mono text-[0.7rem] tracking-widest text-white/45">
          {nn}
        </span>
      </div>

      {/* title fills the plate */}
      <h3 className="relative max-w-[92%] font-display text-2xl font-medium italic leading-[1.12] text-white sm:text-[1.75rem]">
        {title}
      </h3>

      {/* bottom spec line — drafting scale bar */}
      <div className="relative flex items-center gap-3">
        <span
          aria-hidden
          className="h-px flex-1"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, hsl(0 0% 100% / 0.3) 0 1px, transparent 1px 9px)",
          }}
        />
        {typeof techCount === "number" ? (
          <span className="font-mono text-[0.68rem] uppercase tracking-widest text-white/55">
            {techCount} tech
          </span>
        ) : null}
      </div>
    </div>
  );
}
