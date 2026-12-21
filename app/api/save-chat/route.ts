import { NextRequest, NextResponse } from 'next/server'
import { createClient } from 'next-sanity'
import clientConfig from '@/sanity/config/client-config'
import { privateLeadId } from '@/app/lib/privateLeadId'
import { ChatSessionMessage } from '@/types/ChatSession'
import { areMessages, clientIp, createRateLimiter, isPlainObject, readJsonCapped } from '@/app/lib/requestGuards'

// Best-effort on serverless: each instance counts on its own (see requestGuards)
const rateLimit = createRateLimiter(20, 10 * 60 * 1000)

// Above the chat route's cap, so any chat it answered can still be saved
const MAX_BODY_BYTES = 256 * 1024

const isOptionalString = (v: unknown) => v === undefined || v === null || typeof v === 'string'

function isSaveChatBody(body: unknown): boolean {
  if (!isPlainObject(body)) return false
  const { contactId, formSource, messages, startedAt, endedAt, bookingClicked } = body
  return (
    typeof contactId === 'string' &&
    contactId.length > 0 &&
    contactId.length <= 200 &&
    (formSource === undefined || ['contact', 'homeContact', 'ask-mochi'].includes(formSource as string)) &&
    areMessages(messages, ['user', 'mochi'], Infinity, Infinity) &&
    (messages as Record<string, unknown>[]).every((m) => isOptionalString(m.timestamp)) &&
    [startedAt, endedAt].every((v) => !v || (typeof v === 'string' && !Number.isNaN(Date.parse(v)))) &&
    (bookingClicked === undefined || typeof bookingClicked === 'boolean')
  )
}

const sanityClient = createClient({
  ...clientConfig,
  useCdn: false,
  token: process.env.SANITY_WRITE_TOKEN,
})

interface SaveChatBody {
  contactId: string
  formSource: 'contact' | 'homeContact' | 'ask-mochi'
  messages: ChatSessionMessage[]
  startedAt: string
  endedAt: string
  bookingClicked: boolean
}

export async function POST(request: NextRequest) {
  const { allowed, retryAfter } = rateLimit(clientIp(request.headers))
  if (!allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again in a few minutes.' },
      { status: 429, headers: { 'Retry-After': String(retryAfter) } }
    )
  }

  try {
    const read = await readJsonCapped(request, MAX_BODY_BYTES)
    if (!read.ok) {
      return NextResponse.json(
        { error: read.status === 413 ? 'This chat is too large to save.' : 'Invalid request.' },
        { status: read.status }
      )
    }
    if (!isSaveChatBody(read.body)) {
      return NextResponse.json(
        { error: 'contactId and messages are required in the expected format.' },
        { status: 400 }
      )
    }
    const { contactId, formSource, messages, startedAt, endedAt, bookingClicked } = read.body as SaveChatBody

    const userMessages = messages.filter((m) => m.role === 'user')
    if (userMessages.length === 0) {
      // Nothing meaningful to save
      return NextResponse.json({ message: 'No user messages — session not saved.' }, { status: 200 })
    }

    const start = startedAt ? new Date(startedAt) : new Date()
    const end = endedAt ? new Date(endedAt) : new Date()
    const durationSeconds = Math.round((end.getTime() - start.getTime()) / 1000)

    const doc = await sanityClient.create({
      _id: privateLeadId(),
      _type: 'chatSession',
      contactId,
      formSource: formSource ?? 'contact',
      messages: messages.map((m) => ({
        _type: 'object',
        _key: `${m.role}-${m.timestamp ?? Date.now()}`,
        role: m.role,
        content: m.content,
        timestamp: m.timestamp ?? new Date().toISOString(),
      })),
      startedAt: start.toISOString(),
      endedAt: end.toISOString(),
      messageCount: messages.length,
      bookingClicked: bookingClicked ?? false,
      durationSeconds,
    })

    return NextResponse.json(
      { message: 'Chat session saved.', sessionId: doc._id },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error saving chat session:', error)
    return NextResponse.json(
      { error: 'Failed to save chat session.' },
      { status: 500 }
    )
  }
}
