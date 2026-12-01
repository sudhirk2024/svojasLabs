/**
 * Minimal class-name joiner. Keeps the shared UI primitives dependency-free.
 */
export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ');
}
