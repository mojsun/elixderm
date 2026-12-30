import Breadcrumb from '@/app/components/Breadcrumb/Breadcrumb'
import PageHero from '@/app/components/PageHero'
import styles from './TextPage.module.css'

interface TextPageProps {
  /** Short name of the page, shown in the breadcrumb. */
  name: string
  title: string
  /** Opening paragraph, set in larger type. */
  intro?: string
  children: React.ReactNode
}

/** A page made for reading: breadcrumb, title band and one column of text. */
export default function TextPage({ name, title, intro, children }: TextPageProps) {
  return (
    <>
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: name }]} />
      <PageHero title={title} />
      <article className={styles.text}>
        {intro && <p className={styles.intro}>{intro}</p>}
        {children}
      </article>
    </>
  )
}
