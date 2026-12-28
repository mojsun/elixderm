import { describe, expect, it } from 'vitest'
import { cleanProductBrief } from './productBrief'

const sent = {
  name: 'Dana Smith',
  email: 'dana@example.com',
  brandName: 'Example Brand',
  productName: 'Day Cream',
  targetAudience: ['Women', 'Men'],
  certifications: [],
  hasColor: false,
  additionalNotes: '',
}

describe('cleanProductBrief', () => {
  it('keeps a brief as the form sends it', () => {
    expect(cleanProductBrief(sent)).toEqual(sent)
  })

  it('keeps only the fields the form has', () => {
    expect(cleanProductBrief({ ...sent, notAField: 'x', nested: { a: 1 } })).toEqual(sent)
  })

  it('keeps each field only as the kind the form sends', () => {
    const brief = cleanProductBrief({
      ...sent,
      name: { first: 'Dana' },
      phone: 4165550100,
      targetAudience: ['Women', { label: 'Men' }, 7],
      certifications: 'Organic',
      hasColor: 'yes',
    })
    expect(brief.name).toBeUndefined()
    expect(brief.phone).toBeUndefined()
    expect(brief.targetAudience).toEqual(['Women'])
    expect(brief.certifications).toBeUndefined()
    expect(brief.hasColor).toBeUndefined()
  })

  it('reads anything that is not a form as an empty brief', () => {
    for (const input of [null, undefined, 'text', 7, []]) expect(cleanProductBrief(input)).toEqual({})
  })
})
