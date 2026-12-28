/**
 * The product brief a visitor fills in on /product-brief, as it is saved and emailed to the team.
 */

export interface ProductBriefData {
  name: string
  phone?: string
  email: string
  address?: string
  brandName: string
  productName: string
  formulationType?: string
  packagingType?: string
  productCategory?: string
  productDescription?: string
  textureAppearance?: string
  skinFeel?: string
  customerGeneration?: string
  targetAudience?: string[]
  customerNotes?: string
  productAttributes?: string[]
  skinTypes?: string[]
  hasColor?: boolean
  colorDescription?: string
  scentPreference?: string
  scentDescription?: string
  benchmarkProducts?: string
  ingredientOrigin?: string
  ingredientsExclude?: string
  ingredientsInclude?: string
  certifications?: string[]
  certificationsOther?: string
  sellingRegions?: string[]
  sellingRegionsOther?: string
  productSize?: string
  estimatedMsrp?: string
  retailChannels?: string[]
  additionalNotes?: string
}

const TEXT = [
  'name', 'phone', 'email', 'address', 'brandName', 'productName', 'formulationType', 'packagingType',
  'productCategory', 'productDescription', 'textureAppearance', 'skinFeel', 'customerGeneration',
  'customerNotes', 'colorDescription', 'scentPreference', 'scentDescription', 'benchmarkProducts',
  'ingredientOrigin', 'ingredientsExclude', 'ingredientsInclude', 'certificationsOther',
  'sellingRegionsOther', 'productSize', 'estimatedMsrp', 'additionalNotes',
] as const

const LISTS = [
  'targetAudience', 'productAttributes', 'skinTypes', 'certifications', 'sellingRegions', 'retailChannels',
] as const

/** Keeps only the brief's own fields, each as the form sends it: text, a list of text, or yes/no. */
export function cleanProductBrief(input: unknown): Partial<ProductBriefData> {
  if (!input || typeof input !== 'object') return {}
  const sent = input as Record<string, unknown>
  const out: Partial<ProductBriefData> = {}
  for (const field of TEXT) {
    const value = sent[field]
    if (typeof value === 'string') out[field] = value
  }
  for (const field of LISTS) {
    const value = sent[field]
    if (Array.isArray(value)) out[field] = value.filter((item): item is string => typeof item === 'string')
  }
  if (typeof sent.hasColor === 'boolean') out.hasColor = sent.hasColor
  return out
}
