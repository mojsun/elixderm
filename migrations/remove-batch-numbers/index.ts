import { at, defineMigration, set } from "sanity/migrate";

/**
 * Removes order-size numbers, "No MOQ" / "low MOQ" and "small batch" / "start small" wording from product, service and
 * Who We Help pages: each changed field says production is sized to the launch, with no number.
 * A field is changed only if it still holds the old text.
 *
 * Dry run: npx sanity migration run remove-batch-numbers
 * Apply:   npx sanity migration run remove-batch-numbers --no-dry-run
 */
type Change = { path: (string | { _key: string })[]; old: string; new: string };
const CHANGES: Record<string, Change[]> = {
  "053cb12a-af23-4552-9933-122d6ea601a8": [
    {
      "path": [
        "value",
        "images",
        {
          "_key": "7bf976daa4da"
        },
        "heading"
      ],
      "old": "Small-Batch, Low-Risk Orders",
      "new": "Production Sized to Your Line"
    },
    {
      "path": [
        "features",
        "subheading"
      ],
      "old": "Description: Beyond our featured items, we also craft organic facial cleansers, moisturizers, toners, and botanical serums such as bakuchiol or vitamin C. Whatever your organic skincare shop needs, we can formulate and deliver it in small batches.",
      "new": "Description: Beyond our featured items, we also craft organic facial cleansers, moisturizers, toners, and botanical serums such as bakuchiol or vitamin C. Whatever your organic skincare shop needs, we can formulate and deliver it at the volume your line calls for."
    },
    {
      "path": [
        "seo",
        "metaDescription"
      ],
      "old": "Launch your own organic skincare line with our white label and private label solutions. Low MOQs, clean formulas, and full compliance support for shops in the USA & Canada.",
      "new": "Launch your own organic skincare line with our white label and private label solutions. Production sized to your launch, clean formulas, and full compliance support for shops in the USA & Canada."
    }
  ],
  "0a1c2eed-c912-4561-b838-20328474a504": [
    {
      "path": [
        "seo",
        "metaDescription"
      ],
      "old": "Explore top-tier private label hair conditioner solutions. Customize with our bulk options, no MOQ. Fast turnaround for your brand's success.",
      "new": "Explore top-tier private label hair conditioner solutions. Customize with our bulk options, with production sized to your launch. Fast turnaround for your brand's success."
    },
    {
      "path": [
        "value",
        "description"
      ],
      "old": "Choose our private label conditioners for a distinctive touch to your brand, customized to your unique specifications. Our flexible no MOQ policy caters to businesses of all sizes. Experience quick market entry with our efficient production times.",
      "new": "Choose our private label conditioners for a distinctive touch to your brand, customized to your unique specifications. We size each production run to your launch and scale it with your sales. Experience quick market entry with our efficient production times."
    }
  ],
  "0e5a6110-6c76-446f-846e-ad10e388b0b9": [
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "e08a87b59f4e"
        },
        "answer"
      ],
      "old": "No, we take pride in our flexibility with no minimum order quantity (MOQ) requirement. This approach sets us apart, allowing businesses to start small and scale as needed in the realm of men's hair product manufacturing.",
      "new": "Batch sizes depend on the product, formula and packaging. We size your first production run to your launch plan, confirm it in your quote, and scale with your sales."
    },
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "e08a87b59f4e"
        },
        "question"
      ],
      "old": " Are there any MOQs for men's hair product manufacturing?",
      "new": "How are batch sizes set for men's hair product manufacturing?"
    }
  ],
  "174e09cb-a346-4e96-8dff-a6cabb306bbe": [
    {
      "path": [
        "value",
        "description"
      ],
      "old": "Our comprehensive range of private label exfoliation products, including body scrubs, lip scrubs, face scrubs, chemical peels, and peel-off masks, offers unparalleled customization and flexibility. Catering to businesses of all sizes, we ensure low MOQs and scalable production to meet your inventory and market demands. Embrace innovation with our unique formulations and packaging, tailored to your brand’s vision.",
      "new": "Our comprehensive range of private label exfoliation products, including body scrubs, lip scrubs, face scrubs, chemical peels, and peel-off masks, offers unparalleled customization and flexibility. We size each production run to your launch and scale it to meet your inventory and market demands. Embrace innovation with our unique formulations and packaging, tailored to your brand’s vision."
    }
  ],
  "1ec19763-6cc2-496a-ab5b-c4701ec21c90": [
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "e817981f7951"
        },
        "answer"
      ],
      "old": "We pride ourselves on having NO MOQ requirements, making it easier for you to start your own shampoo brand. This feature makes us ideal for both small startups and established brands looking to expand their product range.",
      "new": "Batch sizes depend on the product, formula and packaging. We size your first production run to your launch plan, confirm it in your quote, and scale with your sales."
    },
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "e817981f7951"
        },
        "question"
      ],
      "old": "Are There Any MOQ Requirements?",
      "new": "How are batch sizes set?"
    },
    {
      "path": [
        "seo",
        "metaDescription"
      ],
      "old": "Specializing in private label vegan hair care, we offer customizable solutions with no MOQ. Create your unique brand with our high-quality products.",
      "new": "Specializing in private label vegan hair care, we offer customizable solutions with production sized to your launch. Create your unique brand with our high-quality products."
    },
    {
      "path": [
        "value",
        "description"
      ],
      "old": "Elevate your brand with our fast turnaround times and NO MOQ requirements. Access unique, high-quality ingredients sourced responsibly. Benefit from our highly experienced R&D team.",
      "new": "Elevate your brand with our fast turnaround times and production sized to your launch. Access unique, high-quality ingredients sourced responsibly. Benefit from our highly experienced R&D team."
    }
  ],
  "1ed61333-d837-46e6-8a27-8e2accb5f35c": [
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "630bf6c4ce33"
        },
        "question"
      ],
      "old": " Can you accommodate small batch orders for specialty soap bars?",
      "new": "Can you produce specialty soap bars at the volume my line needs?"
    },
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "630bf6c4ce33"
        },
        "answer"
      ],
      "old": "Yes, we can accommodate small batch orders, ensuring that businesses of all sizes have access to our specialty soaps, like charcoal soap wholesale and turmeric soap wholesale. This flexibility allows you to test the market with limited risk and scale your orders according to demand. Our goal is to support your growth, whether you're starting with a niche product or expanding an established line.",
      "new": "Yes, we plan each production run around your sales, ensuring businesses have access to our specialty soaps, like charcoal soap wholesale and turmeric soap wholesale. Your orders scale with demand, whether you're starting with a niche product or expanding an established line."
    },
    {
      "path": [
        "seo",
        "metaDescription"
      ],
      "old": "Explore our customizable bulk soap bars with low MOQ. Perfect for businesses, our eco-friendly and organic soaps are tailored to your unique brand vision.\n",
      "new": "Explore our customizable bulk soap bars, with production sized to your launch. Perfect for businesses, our eco-friendly and organic soaps are tailored to your unique brand vision.\n"
    },
    {
      "path": [
        "value",
        "description"
      ],
      "old": "Partner with us for a customized approach to your soap line, featuring bulk natural soap bars and organic options with a focus on sustainability. From eco-friendly packaging to ethically sourced ingredients, we're committed to green practices. Take advantage of our low MOQ and small-run production, perfect for businesses seeking flexibility without compromising on quality.",
      "new": "Partner with us for a customized approach to your soap line, featuring bulk natural soap bars and organic options with a focus on sustainability. From eco-friendly packaging to ethically sourced ingredients, we're committed to green practices. We size each production run to your launch and scale it with your sales, without compromising on quality."
    }
  ],
  "1fdb0db6-3ed3-4e08-b690-e87fa71dde17": [
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "cb13d8804a30"
        },
        "answer"
      ],
      "old": "Absolutely not. As one of the leading natural hair products manufacturers, we offer no Minimum Order Quantity (MOQ). This flexibility allows startups and established brands alike to offer high-quality, private label natural hair care products.",
      "new": "Batch sizes depend on the product, formula and packaging. We size your first production run to your launch plan, confirm it in your quote, and scale with your sales."
    },
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "cb13d8804a30"
        },
        "question"
      ],
      "old": "Is There an MOQ Requirement for Natural Hair Products Private Label?",
      "new": "How are batch sizes set for natural hair products private label?"
    },
    {
      "path": [
        "seo",
        "metaDescription"
      ],
      "old": "Bring your natural hair care line to life with customizable, cruelty-free shampoo formulations. No MOQ. Fast Turnaround. High-Quality Ingredients. Book a call today!",
      "new": "Bring your natural hair care line to life with customizable, cruelty-free shampoo formulations. Production sized to your launch. Fast Turnaround. High-Quality Ingredients. Book a call today!"
    }
  ],
  "35a279f8-4418-4fa5-b769-1d13d1159cf7": [
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "dcb0cad12933"
        },
        "answer"
      ],
      "old": "Yes. With low minimum order quantities, even small studios can launch branded aftercare without heavy investment. You can start with core products like tattoo balm or butter, test them with clients, and reorder as demand grows.",
      "new": "Yes. We size your first production run to your studio's launch plan. You can start with core products like tattoo balm or butter, offer them to clients, and reorder as demand grows."
    }
  ],
  "464a398c-ddc0-4775-aec1-22d0d5fd5b49": [
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "6ef27d5b6eee"
        },
        "answer"
      ],
      "old": "Unlike many pet shampoo manufacturers, we do not have a MOQ (Minimum Order Quantity) requirement. Whether you're a startup or an established brand, we provide the same level of excellence in fast turnaround times and product development.",
      "new": "Batch sizes depend on the product, formula and packaging. We size your first production run to your launch plan, confirm it in your quote, and scale with your sales."
    },
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "6ef27d5b6eee"
        },
        "question"
      ],
      "old": "Is There a MOQ Requirement for Custom Dog Shampoo?",
      "new": "How are batch sizes set for custom dog shampoo?"
    },
    {
      "path": [
        "value",
        "images",
        {
          "_key": "af4ca51e58ae"
        },
        "heading"
      ],
      "old": "NO MOQ Requirement",
      "new": "Batches Sized to Your Launch"
    }
  ],
  "7f972bbc-3fd3-4f6f-8b6e-96d1066ac2d8": [
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "0449f5f77834"
        },
        "answer"
      ],
      "old": "Yes, we provide bulk private label anti dandruff shampoo options with no minimum order quantity. This flexibility is ideal for businesses of all sizes, allowing for scalable orders that meet your specific market demands and business growth stages.",
      "new": "Yes, we provide bulk private label anti dandruff shampoo options, with production sized to your launch and scaled to your market demands and business growth stages."
    }
  ],
  "8af42217-5713-46fc-8bf0-6ba77d62f37d": [
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "88c9b5612092"
        },
        "answer"
      ],
      "old": "Our custom cosmetic packaging solutions are tailored to meet your brand's unique requirements. We offer both aesthetics and functionality, combining innovative design with sustainable materials. With no MOQ requirement and quick turnaround times, we are your go-to cosmetic packaging suppliers.",
      "new": "Our custom cosmetic packaging solutions are tailored to meet your brand's unique requirements. We offer both aesthetics and functionality, combining innovative design with sustainable materials. With production sized to your launch and quick turnaround times, we are your go-to cosmetic packaging suppliers."
    },
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "50a66457285e"
        },
        "answer"
      ],
      "old": "Absolutely, we specialize in offering scalable solutions, including skincare packaging for small businesses. Our NO MOQ requirement allows for smaller orders, ensuring that even startups can benefit from high-quality, customized packaging options.",
      "new": "Absolutely, we specialize in offering scalable solutions, including skincare packaging for growing businesses. We size each packaging run to your launch plan and scale it with your sales."
    },
    {
      "path": [
        "seo",
        "metaDescription"
      ],
      "old": "Custom Cosmetic Packaging Solutions - No MOQ, Quick Turnaround",
      "new": "Custom Cosmetic Packaging Solutions - Production Sized to Your Launch, Quick Turnaround"
    }
  ],
  "8d740d2f-08cb-4ce3-95bb-464aa80075db": [
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "0ea69e061ede"
        },
        "answer"
      ],
      "old": "Absolutely. Private label manufacturing is designed to grow with your business. Distributors may start with small batches for testing and scale up to thousands of units across multiple categories, ensuring supply keeps pace with client demand without added infrastructure costs.",
      "new": "Absolutely. Private label manufacturing is designed to grow with your business. Distributors can scale up to thousands of units across multiple categories, ensuring supply keeps pace with client demand without added infrastructure costs."
    },
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "1aa39973b79f"
        },
        "answer"
      ],
      "old": "Low MOQs let distributors test new products with as few as 25–50 units. This reduces upfront investment and prevents being stuck with unsold stock. It’s an effective way to explore new categories, like organic skincare or men’s grooming, before committing to larger wholesale orders.",
      "new": "We size each production run to a distributor's sales plan and confirm it in the quote, so you can add a new category, like organic skincare or men’s grooming, and scale as it sells."
    },
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "1aa39973b79f"
        },
        "question"
      ],
      "old": "How do low minimum order quantities (MOQs) reduce distributor risk?",
      "new": "How do you size production runs for distributors?"
    }
  ],
  "943c7752-d655-42cd-9ad0-ce22b5c2fbe2": [
    {
      "path": [
        "featuresOverview",
        "items",
        {
          "_key": "be0689245a36"
        },
        "title"
      ],
      "old": "No MOQ Requirement",
      "new": "Batches Sized to Your Launch"
    }
  ],
  "a9118ca0-382d-41c5-a54c-7154f2176e33": [
    {
      "path": [
        "value",
        "description"
      ],
      "old": "Adding your own grooming products is a proven way to stand out. Start small, scale with demand, and deliver formulas that reflect your brand’s standards.",
      "new": "Adding your own grooming products is a proven way to stand out. Scale with demand, and deliver formulas that reflect your brand’s standards."
    },
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "fccf2cae9288"
        },
        "answer"
      ],
      "old": "Yes, you don’t need thousands of units to begin. Low minimum order quantities make it possible to launch beard oils, hair styling products, or men’s skincare with a small batch and expand as demand grows.",
      "new": "Yes. We size your first production run to your launch plan, so you can launch beard oils, hair styling products, or men’s skincare and expand as demand grows."
    },
    {
      "path": [
        "hero",
        "description"
      ],
      "old": "Create standout beard oils, pomades, hair wax, and shave care tailored to your clientele. With low MOQs, premium formulations, and compliant packaging for USA and Canada, your products are built to match your brand identity and boost sales.",
      "new": "Create standout beard oils, pomades, hair wax, and shave care tailored to your clientele. With production sized to your launch, premium formulations, and compliant packaging for USA and Canada, your products are built to match your brand identity and boost sales."
    },
    {
      "path": [
        "value",
        "images",
        {
          "_key": "8d8bcf732e21"
        },
        "heading"
      ],
      "old": "Low Minimum Orders to Begin",
      "new": "Batches Sized to Your Launch"
    }
  ],
  "daad1ff4-1f4e-4573-b8a9-0983607848f3": [
    {
      "path": [
        "specialties",
        "items",
        {
          "_key": "9433af88352c"
        },
        "description"
      ],
      "old": "We specialize in transitioning your cosmetic products from small-batch to large-scale manufacturing. Leveraging our state-of-the-art facilities and expertise in production planning and quality control, we facilitate a seamless and effective scale-up process.",
      "new": "We specialize in taking your cosmetic products to large-scale manufacturing. Leveraging our state-of-the-art facilities and expertise in production planning and quality control, we facilitate a seamless and effective scale-up process."
    },
    {
      "path": [
        "featuresOverview",
        "items",
        {
          "_key": "ccdf6ad8c21e"
        },
        "description"
      ],
      "old": "From small-batch to mass production.",
      "new": "From your current run to mass production."
    },
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "a920abb0b5c7"
        },
        "answer"
      ],
      "old": "Our scale-up production service focuses on transitioning your product from small-batch production to large-scale cosmetic manufacturing. With our expertise in production planning, resource allocation, and quality control, we ensure a smooth and seamless scaling process.",
      "new": "Our scale-up production service takes your product from its current production to large-scale cosmetic manufacturing. With our expertise in production planning, resource allocation, and quality control, we ensure a smooth and seamless scaling process."
    },
    {
      "path": [
        "featuresOverview",
        "items",
        {
          "_key": "4c63544e64d0"
        },
        "title"
      ],
      "old": "No MOQ Requirement",
      "new": "Batches Sized to Your Launch"
    },
    {
      "path": [
        "value",
        "description"
      ],
      "old": "Whether you're looking to find a skincare manufacturer for a new product line or seeking cosmetic manufacturing companies for scale-up, Elixderm has the expertise and facilities to deliver. Benefit from our NO MOQ requirement and fast turnaround times as you develop and grow your brand.",
      "new": "Whether you're looking to find a skincare manufacturer for a new product line or seeking cosmetic manufacturing companies for scale-up, Elixderm has the expertise and facilities to deliver. Benefit from production sized to your launch and fast turnaround times as you develop and grow your brand."
    }
  ],
  "f107332a-773b-44d5-8b77-fc32fc8974e8": [
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "89705bbc0313"
        },
        "answer"
      ],
      "old": "We support boutique runs with low MOQs so single-location groomers or indie pet shops can test demand without heavy inventory risk. Start lean, then scale SKUs as sales prove out.",
      "new": "We size each production run to your shop's sales plan and confirm it in your quote, then scale SKUs as sales prove out."
    },
    {
      "path": [
        "faq",
        "items",
        {
          "_key": "89705bbc0313"
        },
        "question"
      ],
      "old": "What are your MOQs and how “small” can I start a private label pet product line?",
      "new": "How are batch sizes set for a private label pet product line?"
    },
    {
      "path": [
        "value",
        "images",
        {
          "_key": "cca681d0c93f"
        },
        "heading"
      ],
      "old": "Launch with low minimum orders",
      "new": "Batches Sized to Your Launch"
    }
  ]
};

function valueAt(doc: unknown, path: Change["path"]): unknown {
  let node: any = doc;
  for (const seg of path) {
    if (node == null) return undefined;
    node = typeof seg === "string" ? node[seg] : (node as any[]).find((item) => item?._key === seg._key);
  }
  return node;
}

export default defineMigration({
  title: "Remove order-size numbers and MOQ wording",
  documentTypes: ["product", "service", "whoWeHelp"],
  filter: `_id in ["053cb12a-af23-4552-9933-122d6ea601a8", "0a1c2eed-c912-4561-b838-20328474a504", "0e5a6110-6c76-446f-846e-ad10e388b0b9", "174e09cb-a346-4e96-8dff-a6cabb306bbe", "1ec19763-6cc2-496a-ab5b-c4701ec21c90", "1ed61333-d837-46e6-8a27-8e2accb5f35c", "1fdb0db6-3ed3-4e08-b690-e87fa71dde17", "35a279f8-4418-4fa5-b769-1d13d1159cf7", "464a398c-ddc0-4775-aec1-22d0d5fd5b49", "7f972bbc-3fd3-4f6f-8b6e-96d1066ac2d8", "8af42217-5713-46fc-8bf0-6ba77d62f37d", "8d740d2f-08cb-4ce3-95bb-464aa80075db", "943c7752-d655-42cd-9ad0-ce22b5c2fbe2", "a9118ca0-382d-41c5-a54c-7154f2176e33", "daad1ff4-1f4e-4573-b8a9-0983607848f3", "f107332a-773b-44d5-8b77-fc32fc8974e8"]`,
  migrate: {
    document(doc) {
      return (CHANGES[doc._id] ?? [])
        .filter((c) => valueAt(doc, c.path) === c.old)
        .map((c) => at(c.path, set(c.new)));
    },
  },
});
