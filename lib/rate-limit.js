const globalForRateLimit = globalThis;

const store = globalForRateLimit.astroVaRateLimitStore || new Map();

if (!globalForRateLimit.astroVaRateLimitStore) {
  globalForRateLimit.astroVaRateLimitStore = store;
}

function cleanup(now) {
  for (const [key, bucket] of store.entries()) {
    if (bucket.resetAt <= now) {
      store.delete(key);
    }
  }
}

export function checkRateLimit(key, { limit, windowMs }) {
  const now = Date.now();

  cleanup(now);

  const existingBucket = store.get(key);

  if (!existingBucket || existingBucket.resetAt <= now) {
    const resetAt = now + windowMs;
    store.set(key, {
      count: 1,
      resetAt,
    });

    return {
      allowed: true,
      remaining: limit - 1,
      retryAfter: Math.ceil(windowMs / 1000),
    };
  }

  if (existingBucket.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfter: Math.max(1, Math.ceil((existingBucket.resetAt - now) / 1000)),
    };
  }

  existingBucket.count += 1;

  return {
    allowed: true,
    remaining: limit - existingBucket.count,
    retryAfter: Math.ceil((existingBucket.resetAt - now) / 1000),
  };
}
