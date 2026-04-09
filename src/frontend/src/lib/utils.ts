import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { DateRange, Period } from "../types";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Format a bigint amount (in minor units, e.g. cents) to a display string.
 * Amounts are stored as integers representing full currency units × 100.
 */
export function formatCurrency(amount: bigint, symbol = "$"): string {
  const num = Number(amount) / 100;
  return `${symbol}${num.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Format a bigint nanosecond timestamp to a human-readable date.
 */
export function formatDate(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Format a bigint nanosecond timestamp to a short date (no year).
 */
export function formatShortDate(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

/**
 * Returns the current month key in 'YYYY-MM' format.
 */
export function getCurrentMonth(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

/**
 * Convert a JS Date to nanosecond bigint timestamp.
 */
export function dateToTimestamp(date: Date): bigint {
  return BigInt(date.getTime()) * 1_000_000n;
}

/**
 * Convert a nanosecond bigint timestamp to a JS Date.
 */
export function timestampToDate(ts: bigint): Date {
  return new Date(Number(ts / 1_000_000n));
}

/**
 * Get {from, to} timestamps (in ns bigint) for a given period.
 */
export function getDateRange(
  period: Period,
  customRange?: DateRange | null,
): DateRange {
  if (period === "custom" && customRange) return customRange;

  const now = new Date();
  let from: Date;
  const to = new Date(now);
  to.setHours(23, 59, 59, 999);

  switch (period) {
    case "day":
      from = new Date(now);
      from.setHours(0, 0, 0, 0);
      break;
    case "week": {
      from = new Date(now);
      const day = from.getDay();
      from.setDate(from.getDate() - day);
      from.setHours(0, 0, 0, 0);
      break;
    }
    case "month":
      from = new Date(now.getFullYear(), now.getMonth(), 1);
      break;
    case "year":
      from = new Date(now.getFullYear(), 0, 1);
      break;
    default:
      from = new Date(now.getFullYear(), now.getMonth(), 1);
  }

  return {
    from: dateToTimestamp(from),
    to: dateToTimestamp(to),
  };
}

/**
 * Capitalize first letter.
 */
export function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/**
 * Get a budget percentage (0-100), clamped to 100.
 */
export function getBudgetPercent(spent: bigint, limit: bigint): number {
  if (limit === 0n) return 0;
  return Math.min(100, Math.round((Number(spent) / Number(limit)) * 100));
}

/**
 * Get the color class for a budget progress bar.
 */
export function getBudgetColor(
  percent: number,
): "success" | "warning" | "destructive" {
  if (percent < 50) return "success";
  if (percent < 80) return "warning";
  return "destructive";
}

/**
 * Format today as an ISO date string (for date inputs).
 */
export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}
