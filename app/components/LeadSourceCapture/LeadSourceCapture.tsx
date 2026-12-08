'use client'

import { useEffect } from 'react'
import { captureLeadSource } from '@/app/lib/leadSource'

/** Saves the campaign tags of the visit when a page first loads, so forms can send them later. */
export default function LeadSourceCapture() {
  useEffect(() => {
    captureLeadSource()
  }, [])
  return null
}
