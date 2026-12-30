import { Fragment } from 'react'
import Link from 'next/link'
import QuoteCTA from '@/app/components/CTA/Cta'
import TextPage from '@/app/components/TextPage'
import { answerPageFaq, type AnswerPageContent } from '@/app/lib/answerPages'

interface AnswerPageProps {
  page: AnswerPageContent
}

export default function AnswerPage({ page }: AnswerPageProps) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: answerPageFaq(page).map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <TextPage name={page.name} title={page.title} intro={page.intro}>
        {page.sections.map(({ heading, text, steps }) => (
          <Fragment key={heading}>
            <h2>{heading}</h2>
            {text?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {steps && (
              <ol>
                {steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            )}
          </Fragment>
        ))}
        <h2>Next step</h2>
        <p>
          {page.nextStep} <Link href="/contact-us">www.elixderm.com/contact-us</Link>
        </p>
      </TextPage>
      <QuoteCTA />
    </>
  )
}
