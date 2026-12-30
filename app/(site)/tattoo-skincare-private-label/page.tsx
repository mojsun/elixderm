import AnswerPage from '@/app/components/AnswerPage'
import { ANSWER_PAGES } from '@/app/lib/answerPages'
import { pageMetadata } from '@/app/lib/pageMetadata'

const page = ANSWER_PAGES.tattooSkincare

export const metadata = pageMetadata(`/${page.slug}`, page.metaTitle, page.metaDescription)

export default function TattooSkincarePage() {
  return <AnswerPage page={page} />
}
