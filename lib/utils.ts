import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a date range for experience/education timelines. */
export function formatDateRange(
  start: string | null | undefined,
  end: string | null | undefined,
  isCurrent?: boolean,
): string {
  const fmt = (d: string) =>
    new Date(d).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  const startLabel = start ? fmt(start) : "";
  const endLabel = isCurrent ? "Present" : end ? fmt(end) : "";
  if (startLabel && endLabel) return `${startLabel} — ${endLabel}`;
  return startLabel || endLabel || "";
}

export function yearOf(date: string | null | undefined): string {
  if (!date) return "";
  return new Date(date).getFullYear().toString();
}
