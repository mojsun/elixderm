import { describe, expect, it } from 'vitest'
import { PRIVATE_LEAD_PREFIX, privateLeadId } from './privateLeadId'

describe('privateLeadId', () => {
  it('puts every new lead under the private prefix', () => {
    const id = privateLeadId()
    expect(id.startsWith(PRIVATE_LEAD_PREFIX)).toBe(true)
    expect(id).toMatch(/^leads\.[0-9a-f-]{36}$/)
  })

  it('never repeats', () => {
    expect(privateLeadId()).not.toBe(privateLeadId())
  })
})
