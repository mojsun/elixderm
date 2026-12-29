import type { Metadata } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.elixderm.com'

/** Title, description, sharing card and canonical address, set the way the listing pages set theirs. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = `${BASE_URL}${path}`

  return {
    title,
    description,
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Elixderm',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    alternates: {
      canonical: url,
    },
  }
}
