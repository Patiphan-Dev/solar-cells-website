import fs from "node:fs";
import path from "node:path";

const MEDIA_DIR = path.join(process.cwd(), "public", "media");
const MEDIA_EXTENSION = ".webp";

/**
 * Server-only: returns the public URL of /media/<id>.webp when the file exists
 * at build time, otherwise null so the caller renders its drawn fallback.
 */
export function resolveMediaSrc(id: string): string | null {
  const fileName = `${id}${MEDIA_EXTENSION}`;
  return fs.existsSync(path.join(MEDIA_DIR, fileName)) ? `/media/${fileName}` : null;
}

export function resolveMediaMap<K extends string>(ids: Record<K, string>): Record<K, string | null> {
  const entries = Object.entries(ids) as [K, string][];
  return Object.fromEntries(entries.map(([key, id]) => [key, resolveMediaSrc(id)])) as Record<K, string | null>;
}
