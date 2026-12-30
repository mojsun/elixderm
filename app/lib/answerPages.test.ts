import { describe, expect, it } from 'vitest'
import { ANSWER_PAGE_LIST, ANSWER_PAGES, answerPageFaq, type AnswerPageContent } from './answerPages'

const wholeText = (page: AnswerPageContent) =>
  [
    page.name,
    page.title,
    page.metaTitle,
    page.metaDescription,
    page.intro,
    ...page.sections.flatMap(({ heading, text = [], steps = [] }) => [heading, ...text, ...steps]),
    page.nextStep,
  ].join('\n')

describe.each(ANSWER_PAGE_LIST.map((page) => [page.slug, page] as const))('/%s', (_, page) => {
  it('has no gap left to fill in', () => {
    expect(wholeText(page)).not.toMatch(/[[\]{}]|TODO|TBC/)
  })

  it('names no order minimum and no price', () => {
    expect(wholeText(page)).not.toMatch(/MOQ|minimum|\$|\bunits\b/i)
  })

  it('has a title and description that fit in search results', () => {
    expect(page.metaTitle.length).toBeLessThanOrEqual(60)
    expect(page.metaDescription.length).toBeGreaterThanOrEqual(110)
    expect(page.metaDescription.length).toBeLessThanOrEqual(160)
  })

  it('puts only its question headings in the FAQ data, with their answers', () => {
    const faq = answerPageFaq(page)
    expect(faq.length).toBeGreaterThanOrEqual(2)
    for (const { question, answer } of faq) {
      expect(question).toMatch(/\?$/)
      expect(wholeText(page)).toContain(question)
      expect(answer).toMatch(/\.$/)
    }
  })
})

describe('the answer pages', () => {
  it('each have their own address', () => {
    expect(new Set(ANSWER_PAGE_LIST.map((page) => page.slug)).size).toBe(4)
  })

  it('describe tattoo skincare as a cosmetic, with no treatment words', () => {
    expect(wholeText(ANSWER_PAGES.tattooSkincare)).not.toMatch(
      /aftercare|\bheal(s|ed|ing)?\b|wound|sooth|infection/i
    )
  })
})
