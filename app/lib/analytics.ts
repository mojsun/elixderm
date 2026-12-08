declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

/**
 * Sends a Google Analytics event. gtag comes from the snippet in app/(site)/layout.tsx; events
 * sent before Google's script has loaded wait in its queue. Does nothing if Analytics is blocked.
 */
export function trackEvent(name: string, params: Record<string, string> = {}): void {
  window.gtag?.('event', name, params)
}
