import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
export function minutesAgo(minutes: number) { if (minutes < 1) return "Just now"; if (minutes < 60) return String(minutes) + "m ago"; return String(Math.floor(minutes / 60)) + "h " + String(minutes % 60) + "m ago"; }