/**
 * Where a lead came from, kept with the lead in Sanity and in the notification email.
 *
 * The campaign tags of a visit (utm_source, utm_medium, ...) are saved in the browser when the
 * visitor arrives, so they are still known when a form is sent later in that visit or on a
 * return visit within 30 days. A visit with tags, or from another site, replaces the saved
 * source; a direct visit keeps it (the rule Google Analytics uses).
 */

export type LeadSource = {
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  utmContent?: string
  utmTerm?: string
  /** The other site the visitor came from, such as l.instagram.com or www.google.com. */
  referrer?: string
  /** The page the visit started on, without its query string. */
  landingPage?: string
  /** When that visit started (ISO date). */
  capturedAt?: string
}

const STORAGE_KEY = 'elixderm-lead-source'
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000
const MAX_LENGTH = 200

const UTM_PARAMS: [string, keyof LeadSource][] = [
  ['utm_source', 'utmSource'],
  ['utm_medium', 'utmMedium'],
  ['utm_campaign', 'utmCampaign'],
  ['utm_content', 'utmContent'],
  ['utm_term', 'utmTerm'],
]

const FIELDS: (keyof LeadSource)[] = [
  'utmSource', 'utmMedium', 'utmCampaign', 'utmContent', 'utmTerm', 'referrer', 'landingPage', 'capturedAt',
]

/** Keeps only the known fields, as trimmed text of at most 200 characters; undefined if none is left. */
export function cleanLeadSource(input: unknown): LeadSource | undefined {
  if (!input || typeof input !== 'object') return undefined
  const out: LeadSource = {}
  for (const field of FIELDS) {
    const value = (input as Record<string, unknown>)[field]
    if (typeof value === 'string' && value.trim()) out[field] = value.trim().slice(0, MAX_LENGTH)
  }
  return Object.keys(out).length ? out : undefined
}

function hostOf(url: string): string {
  try {
    return new URL(url).hostname
  } catch {
    return ''
  }
}

const bareHost = (host: string) => host.replace(/^www\./, '')

/**
 * The source of a visit, from the page address and the referrer. Null for a direct visit or a
 * click from our own site, so the saved source is kept.
 */
export function sourceOfVisit(url: string, referrer: string, now: Date): LeadSource | null {
  let page: URL
  try {
    page = new URL(url)
  } catch {
    return null
  }

  const source: LeadSource = {}
  for (const [param, field] of UTM_PARAMS) {
    const value = page.searchParams.get(param)
    if (value) source[field] = value
  }
  const referrerHost = hostOf(referrer)
  if (referrerHost && bareHost(referrerHost) !== bareHost(page.hostname)) source.referrer = referrerHost

  if (!Object.keys(source).length) return null
  source.landingPage = page.pathname
  source.capturedAt = now.toISOString()
  return cleanLeadSource(source) ?? null
}

/** Whether a saved source is recent enough to credit: under 30 days old. */
export function isFresh(source: LeadSource | undefined, now: Date): boolean {
  if (!source?.capturedAt) return false
  const age = now.getTime() - new Date(source.capturedAt).getTime()
  return age >= 0 && age <= MAX_AGE_MS
}

/** A short label for reports: the utm_source, else the referring site, else "(direct)". */
export function leadSourceLabel(source: LeadSource | undefined): string {
  return source?.utmSource || source?.referrer || '(direct)'
}

/** One line for the notification email, such as "instagram / social / reels, landed on /contact-us". */
export function describeLeadSource(source: LeadSource | undefined): string {
  if (!source) return 'Direct visit or not known'
  const tags = [source.utmSource, source.utmMedium, source.utmCampaign, source.utmContent].filter(Boolean).join(' / ')
  const origin = tags || (source.referrer ? `From ${source.referrer}` : '')
  const parts = [origin, source.landingPage ? `landed on ${source.landingPage}` : ''].filter(Boolean)
  return parts.join(', ') || 'Direct visit or not known'
}

/** Escapes text for HTML, so values from a page address can't add markup to an email. */
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/** Saves the source of this visit, if it has one. Runs once when a page of the site first loads. */
export function captureLeadSource(): void {
  try {
    const source = sourceOfVisit(window.location.href, document.referrer, new Date())
    if (source) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(source))
  } catch {
    // Storage can be blocked (private browsing, strict settings); see getLeadSource.
  }
}

/** The source to send with a form: the saved one if under 30 days old, else this page's own. */
export function getLeadSource(): LeadSource | undefined {
  const now = new Date()
  try {
    const saved = cleanLeadSource(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? 'null'))
    if (saved && isFresh(saved, now)) return saved
  } catch {
    // Nothing saved, or storage is blocked: fall back to the current page below.
  }
  try {
    return sourceOfVisit(window.location.href, document.referrer, now) ?? undefined
  } catch {
    return undefined
  }
}
