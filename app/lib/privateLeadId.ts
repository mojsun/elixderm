import { randomUUID } from 'crypto'

/**
 * Sanity never serves documents whose ID contains a dot to requests without a token, even in a
 * public dataset. Leads, chats and briefs are saved under this prefix so they stay private.
 */
export const PRIVATE_LEAD_PREFIX = 'leads.'

export function privateLeadId(): string {
  return `${PRIVATE_LEAD_PREFIX}${randomUUID()}`
}
