import type { Unit } from '../types';

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatShortDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

const pkr = new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 });

export function formatPKR(amount: number): string {
  return `Rs. ${pkr.format(Math.round(amount))}`;
}

export function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours} hr` : `${hours} hr ${rest} min`;
}

export function formatQuantity(quantity: number | null, unit: Unit): string {
  if (quantity === null) return unit === 'to taste' ? 'to taste' : 'as needed';
  const rounded = Math.round(quantity * 100) / 100;
  const value = Number.isInteger(rounded) ? String(rounded) : String(rounded);
  if (unit === 'piece') return `${value}`;
  if (unit === 'to taste') return `${value} (to taste)`;
  return `${value} ${unit}`;
}

export function readingTime(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 210));
}

export function pluralize(count: number, singular: string, plural?: string): string {
  return count === 1 ? singular : (plural ?? `${singular}s`);
}

export function isoDuration(minutes: number): string {
  return `PT${Math.max(1, Math.round(minutes))}M`;
}

export function truncate(text: string, max = 160): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}
