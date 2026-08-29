const WINDOW_MS = 60_000;
const LIMIT = 20;

type Bucket = { tokens: number; updatedAt: number };

const buckets = new Map<string, Bucket>();

export function consumeRateLimit(
  key: string,
  limit = LIMIT,
): { ok: true } | { ok: false; retryAfterSec: number } {
  const now = Date.now();
  if (buckets.size > 4000) {
    for (const [id, bucket] of buckets) {
      if (now - bucket.updatedAt > WINDOW_MS * 2) buckets.delete(id);
    }
  }

  let bucket = buckets.get(key);
  if (!bucket) {
    buckets.set(key, { tokens: limit - 1, updatedAt: now });
    return { ok: true };
  }

  const refill = ((now - bucket.updatedAt) / WINDOW_MS) * limit;
  bucket.tokens = Math.min(limit, bucket.tokens + refill);
  bucket.updatedAt = now;

  if (bucket.tokens < 1) {
    const retryAfterSec = Math.max(1, Math.ceil(((1 - bucket.tokens) / limit) * (WINDOW_MS / 1000)));
    return { ok: false, retryAfterSec };
  }

  bucket.tokens -= 1;
  return { ok: true };
}
