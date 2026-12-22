/**
 * Size and rate caps for the public API routes.
 */

/**
 * Best-effort only: the counts live in this server instance's memory. On serverless hosting each
 * instance counts separately and forgets on a cold start, so this slows abuse but is not a hard
 * limit. A spending budget at the provider is still needed.
 */
export function createRateLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, { count: number; resetAt: number }>()

  return function check(key: string, now = Date.now()): { allowed: boolean; retryAfter: number } {
    // Keep the map from growing without end
    if (hits.size > 5000) {
      for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k)
    }

    let entry = hits.get(key)
    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + windowMs }
      hits.set(key, entry)
    }
    entry.count += 1

    return { allowed: entry.count <= limit, retryAfter: Math.ceil((entry.resetAt - now) / 1000) }
  }
}

/** The visitor's address as the hosting platform reports it. */
export function clientIp(headers: Headers): string {
  return (
    headers.get('x-real-ip')?.trim() ||
    headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown'
  )
}

export type CappedJson =
  | { ok: true; body: unknown }
  | { ok: false; status: 400 | 413 }

/** Reads a JSON body, stopping as soon as it grows past maxBytes. */
export async function readJsonCapped(request: Request, maxBytes: number): Promise<CappedJson> {
  if (Number(request.headers.get('content-length')) > maxBytes) return { ok: false, status: 413 }
  if (!request.body) return { ok: false, status: 400 }

  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let size = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > maxBytes) {
      await reader.cancel()
      return { ok: false, status: 413 }
    }
    chunks.push(value)
  }

  try {
    return { ok: true, body: JSON.parse(Buffer.concat(chunks).toString('utf8')) }
  } catch {
    return { ok: false, status: 400 }
  }
}

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** The latest messages that fit in maxChars, oldest first. The newest is always kept, cut short if it must be. */
export function recentMessages<T extends { content: string }>(messages: T[], maxCount: number, maxChars: number): T[] {
  const kept: T[] = []
  let room = maxChars
  for (const m of messages.slice(-maxCount).reverse()) {
    if (m.content.length > room) {
      if (kept.length === 0) kept.push({ ...m, content: m.content.slice(0, room) })
      break
    }
    kept.push(m)
    room -= m.content.length
  }
  return kept.reverse()
}

/** True when value is a list of at most maxCount messages with an allowed role and capped text. */
export function areMessages(
  value: unknown,
  roles: readonly string[],
  maxCount: number,
  maxLength: number
): boolean {
  return (
    Array.isArray(value) &&
    value.length <= maxCount &&
    value.every(
      (m) =>
        isPlainObject(m) &&
        typeof m.role === 'string' &&
        roles.includes(m.role) &&
        typeof m.content === 'string' &&
        m.content.length <= maxLength
    )
  )
}
