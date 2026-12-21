import { describe, expect, it } from 'vitest'
import { areMessages, clientIp, createRateLimiter, readJsonCapped, recentMessages } from './requestGuards'

const post = (body: string) => new Request('http://localhost/api', { method: 'POST', body })

describe('createRateLimiter', () => {
  it('blocks past the limit and opens again after the window', () => {
    const check = createRateLimiter(2, 1000)
    expect(check('a', 0).allowed).toBe(true)
    expect(check('a', 1).allowed).toBe(true)
    expect(check('a', 2).allowed).toBe(false)
    expect(check('b', 2).allowed).toBe(true)
    expect(check('a', 1000).allowed).toBe(true)
  })
})

describe('clientIp', () => {
  it('takes the platform address first', () => {
    expect(clientIp(new Headers({ 'x-real-ip': '1.1.1.1', 'x-forwarded-for': '2.2.2.2' }))).toBe('1.1.1.1')
    expect(clientIp(new Headers({ 'x-forwarded-for': '2.2.2.2, 3.3.3.3' }))).toBe('2.2.2.2')
  })
})

describe('readJsonCapped', () => {
  it('reads a small body and refuses a large or broken one', async () => {
    expect(await readJsonCapped(post('{"a":1}'), 100)).toEqual({ ok: true, body: { a: 1 } })
    expect(await readJsonCapped(post('"' + 'x'.repeat(200) + '"'), 100)).toEqual({ ok: false, status: 413 })
    expect(await readJsonCapped(post('{'), 100)).toEqual({ ok: false, status: 400 })
  })
})

describe('areMessages', () => {
  it('checks count, role and length', () => {
    const roles = ['user', 'assistant']
    expect(areMessages([{ role: 'user', content: 'hi' }], roles, 2, 10)).toBe(true)
    expect(areMessages([{ role: 'system', content: 'hi' }], roles, 2, 10)).toBe(false)
    expect(areMessages([{ role: 'user', content: 'x'.repeat(11) }], roles, 2, 10)).toBe(false)
    expect(areMessages(Array(3).fill({ role: 'user', content: 'hi' }), roles, 2, 10)).toBe(false)
  })
})

describe('recentMessages', () => {
  const msg = (content: string) => ({ role: 'user', content })

  it('keeps the latest messages that fit, in order', () => {
    expect(recentMessages([msg('a'), msg('b'), msg('c')], 2, 100)).toEqual([msg('b'), msg('c')])
    expect(recentMessages([msg('aaaa'), msg('bb'), msg('cc')], 9, 5)).toEqual([msg('bb'), msg('cc')])
  })

  it('always keeps the newest, cut to the limit', () => {
    expect(recentMessages([msg('a'), msg('x'.repeat(20))], 9, 8)).toEqual([msg('x'.repeat(8))])
    expect(recentMessages([], 9, 8)).toEqual([])
  })
})
