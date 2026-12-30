/**
 * The four answer pages: short pages that each answer one question a brand owner searches for,
 * such as "Who can make a dog shampoo line under my brand in Ontario?". The pages, the footer
 * and both sitemaps read their texts, names and addresses from here.
 */

export interface AnswerSection {
  heading: string
  /** One string for each paragraph. */
  text?: string[]
  /** A numbered list. */
  steps?: string[]
}

export interface AnswerPageContent {
  /** The page's address, without the leading slash. */
  slug: string
  /** Short name for the footer, the breadcrumb and the sitemap page. */
  name: string
  /** The page's main heading. */
  title: string
  metaTitle: string
  metaDescription: string
  intro: string
  /** A section whose heading is a question also goes into the page's FAQ data. */
  sections: AnswerSection[]
  /** The sentence that ends with the link to the quote form. */
  nextStep: string
}

const NOTIFICATION: AnswerSection = {
  heading: 'Who files the Health Canada notification?',
  text: [
    'In Canada, a cosmetic must be notified to Health Canada within 10 days of its first sale. We settle with you who files it before your launch. Ask for the full ingredient list, which the notification needs.',
  ],
}

export const ANSWER_PAGES = {
  dogGrooming: {
    slug: 'dog-grooming-manufacturer-ontario',
    name: 'Dog Grooming Products',
    title: 'Private-label dog grooming products, made for your brand in Mississauga, Ontario',
    metaTitle: 'Dog Grooming Products Manufacturer in Ontario | Elixderm',
    metaDescription:
      'Need a dog shampoo line under your own brand? Elixderm formulates and makes dog grooming products in Mississauga, Ontario, in small first batches.',
    intro:
      'Elixderm is a research lab and plant in Mississauga, Ontario. We formulate and make dog grooming products that sell under your brand, in small first batches.',
    sections: [
      {
        heading: 'What we make for dogs',
        text: [
          'Grooming shampoos and conditioners, in the sizes your customers use, from retail bottles to 3.8 L jugs for salons and wash stations. Tell us what you want to sell and where, and we will suggest a starting point.',
        ],
      },
      {
        heading: 'Two ways to start',
        text: [
          'You can start from one of our own formulas. We have about 100 house formulas. You choose the formula, the scent and the pack. Or we develop a new formula for your brand, for a development fee.',
        ],
      },
      {
        heading: 'How a project runs',
        steps: [
          'You tell us your idea and who will buy it.',
          'We look at similar products on the market.',
          'We prepare the formula in our lab.',
          'You get a sample and tell us what to change.',
          'After approval and tests, we give you the production cost.',
          'We source materials and packaging.',
          'We make the batch and check its quality.',
          'We fill, pack and deliver.',
          'You reorder as it sells.',
        ],
      },
      {
        heading: 'What to have ready',
        text: [
          'The product you want first, how much you expect to sell in a year, where you will sell it, and your target launch date. If you have a product you like, tell us what you like about it.',
        ],
      },
      {
        heading: 'Does it need a notice to Health Canada?',
        text: [
          "It depends on what the product is and what its label says. We settle that with you before production, so it isn't left until launch day.",
        ],
      },
      {
        heading: 'How long does it take?',
        text: [
          'A formula we already have is quicker than a new one. A first order also takes longer than a reorder, because you approve a sample first. We give you a timeline once your product list and packaging are confirmed.',
        ],
      },
    ],
    nextStep:
      'Ask for a quote. The form asks for your name, email, product type, launch timeline and order size range:',
  },

  skincare: {
    slug: 'small-batch-skincare-manufacturer-canada',
    name: 'Small-Batch Skincare',
    title: 'Small-batch skincare manufacturer in Canada for your brand',
    metaTitle: 'Small-Batch Skincare Manufacturer in Canada | Elixderm',
    metaDescription:
      'Elixderm formulates and makes skincare that sells under your brand: creams, lotions, cleansers and serums from Mississauga, Ontario, in small first batches.',
    intro:
      'Elixderm is a research lab and plant in Mississauga, Ontario. We design, formulate and make skincare that sells under your brand, in small first batches, so you can see how your customers respond before you order more.',
    sections: [
      {
        heading: 'What we make',
        text: [
          'Face and body creams, lotions, cleansers, vitamin C serums, hyaluronic acid serums, anti-aging and everyday skin care, and specialty products for beauty clinics.',
        ],
      },
      {
        heading: 'Start from a formula, or make a new one',
        text: [
          'We have about 100 house formulas. Starting from one of them means you choose a texture and a scent instead of beginning from a blank page. If you need something that is yours from the first line, we develop it in our lab for a development fee.',
        ],
      },
      {
        heading: 'How a project runs',
        steps: [
          'Your idea, and who it is for.',
          'A look at similar products.',
          'The formula, in our lab.',
          'A sample for you to try.',
          'Tests, then the production cost.',
          'Sourcing of materials and packaging.',
          'Production and a quality check.',
          'Filling, packing and delivery.',
          'Reorders.',
        ],
      },
      {
        heading: 'What sets the price',
        text: [
          'The formula and its ingredients, the container, the label and the quantity. Tell us which choices you want compared, such as a jar and a pump bottle.',
        ],
      },
      {
        heading: 'Who owns the formula?',
        text: [
          'It depends on where the formula starts: one you bring, one we develop for you, or one of our house formulas. Ask us to put the answer in writing before development starts.',
        ],
      },
      NOTIFICATION,
      {
        heading: 'How long does it take?',
        text: [
          'It depends on whether you start from our formula or a new one, and on your packaging. New formulas need sample rounds and approval. You get a timeline once your product list and packaging are confirmed.',
        ],
      },
    ],
    nextStep: 'Tell us the product, your yearly volume and where you sell:',
  },

  tattooSkincare: {
    slug: 'tattoo-skincare-private-label',
    name: 'Tattoo Skincare',
    title: 'Tattoo skincare made for your brand',
    metaTitle: 'Private Label Tattoo Skincare for Your Brand | Elixderm',
    metaDescription:
      'We can formulate and make lotions, creams and cleansers for tattooed skin that your studio or brand sells under its own name, in small first batches.',
    intro:
      'We can formulate and make skincare that tattoo studios, artists and brands sell under their own name: lotions, creams and cleansers for tattooed skin, in small first batches. Elixderm is a research lab and plant in Mississauga, Ontario.',
    sections: [
      {
        heading: 'What we can make',
        text: [
          'A moisturizing lotion or cream, a gentle-feeling cleanser, or a body oil to sit on your counter next to your work.',
          'Your label says what the product is as a cosmetic: it cleans, moisturizes and leaves skin feeling comfortable. It does not promise to treat anything.',
        ],
      },
      {
        heading: 'Start from a formula, or make a new one',
        text: [
          'We have about 100 house formulas. Start from one and choose the texture, scent and pack, or have a new one developed for you for a development fee.',
        ],
      },
      {
        heading: 'How a project runs',
        steps: [
          'You tell us how your clients will use the product.',
          'We look at what else they can buy.',
          'We prepare the formula in our lab.',
          'You try a sample.',
          'After tests and your approval, we price production.',
          'We source materials and packaging.',
          'We make and check the batch.',
          'We fill, pack and deliver.',
          'You reorder when your shelf runs low.',
        ],
      },
      {
        heading: 'What to tell us',
        text: [
          'Where you will sell it (your studio, online, other studios), roughly how many you expect to sell in a year, the size you picture, and whether you want a scent or none.',
        ],
      },
      NOTIFICATION,
      {
        heading: 'How long does it take?',
        text: [
          'A formula we already have is quicker than a new one, and a reorder is quicker than a first order. We give a timeline once the product and packaging are confirmed.',
        ],
      },
    ],
    nextStep: 'Send us the short quote form and tell us about your studio:',
  },

  hairAndBody: {
    slug: 'private-label-hair-body-care-ontario',
    name: 'Hair & Body Care',
    title: 'Private-label hair and body care, made for your brand',
    metaTitle: 'Hair & Body Care Manufacturer in Ontario | Elixderm',
    metaDescription:
      'Elixderm makes shampoo, conditioner, body lotion, cleansers and oils that sell under your brand, in small first batches from Mississauga, Ontario.',
    intro:
      'Elixderm is a research lab and plant in Mississauga, Ontario. We formulate and make shampoo, conditioner, body lotion and more that sell under your brand, in small first batches.',
    sections: [
      {
        heading: 'What we make',
        text: [
          'Shampoos and conditioners, body creams and lotions, face and body cleansers, and body and massage oils. Retail sizes for a shelf, and larger refills for salons, spas and barbershops.',
        ],
      },
      {
        heading: 'Who this is for',
        text: [
          'Salons and barbershops that want their own shelf line, spas that want their own shower and treatment products, and brands adding a product or a second maker.',
        ],
      },
      {
        heading: 'Start from a formula, or make a new one',
        text: [
          'We have about 100 house formulas. Choose one and set the scent and pack, or have a new formula developed for a development fee. If you already have a formula, ask us to quote on it.',
        ],
      },
      {
        heading: 'How a project runs',
        steps: [
          'Your idea and your customer.',
          'A look at similar products.',
          'The formula, in our lab.',
          'A sample for you to try.',
          'Tests, then the production cost.',
          'Materials and packaging.',
          'Production and a quality check.',
          'Filling, packing and delivery.',
          'Reorders.',
        ],
      },
      {
        heading: 'Packaging',
        text: [
          'We source containers and supply them, or fill into containers you provide. You can send us your label artwork.',
        ],
      },
      NOTIFICATION,
      {
        heading: 'How long does it take?',
        text: [
          'It depends on the formula (ours or new), the packaging and your approvals. A reorder repeats a formula you have already approved. We give a timeline once your product list and packaging are confirmed.',
        ],
      },
    ],
    nextStep: 'Tell us which products you want first:',
  },
} satisfies Record<string, AnswerPageContent>

/** The pages in the order the footer and the sitemap page list them. */
export const ANSWER_PAGE_LIST: AnswerPageContent[] = Object.values(ANSWER_PAGES)

/** The page's question headings with their answers, for its FAQ data. */
export function answerPageFaq(page: AnswerPageContent): { question: string; answer: string }[] {
  return page.sections
    .filter((section) => section.heading.endsWith('?') && section.text)
    .map((section) => ({ question: section.heading, answer: section.text!.join(' ') }))
}
