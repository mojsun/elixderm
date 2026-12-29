import AnswerPage from '@/app/components/AnswerPage'
import { ANSWER_PAGES } from '@/app/lib/answerPages'
import { pageMetadata } from '@/app/lib/pageMetadata'

const page = ANSWER_PAGES.hairAndBody

export const metadata = pageMetadata(`/${page.slug}`, page.metaTitle, page.metaDescription)

export default function HairAndBodyPage() {
  return <AnswerPage page={page} />
}
