import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Zero-pads a number to 2 digits — used for building YYYY-MM-DD date strings. */
export function padDate(n: number): string {
  return n.toString().padStart(2, "0")
}

export function toDateStr(year: number, month: number, day: number): string {
  return `${year}-${padDate(month + 1)}-${padDate(day)}`
}