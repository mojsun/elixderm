import TextPage from '@/app/components/TextPage'
import { ADDRESS } from '@/app/lib/business'
import { pageMetadata } from '@/app/lib/pageMetadata'

// Describes what the site does today. When a form field, a saved record, a cookie or an outside
// service changes, change this page and its date with it.

export const metadata = pageMetadata(
  '/privacy-policy',
  'Privacy | Elixderm',
  'What elixderm.com collects and why, which services handle it, how long we keep it, and how to see, correct or delete your information.'
)

const SERVICES = [
  { name: 'Vercel', role: 'Hosts the website and keeps its server logs' },
  { name: 'Sanity', role: "Stores form answers and saved chats, and the site's text and pictures" },
  { name: 'Resend', role: "Sends the site's emails" },
  { name: 'Google', role: 'Analytics, the booking calendar and its script, a font file for icons, and our email inbox' },
  { name: 'OpenAI', role: 'Powers the chat assistant' },
]

function PrivacyOfficer() {
  return (
    <>
      our privacy officer, <a href="mailto:hello@elixderm.com">hello@elixderm.com</a>
    </>
  )
}

export default function PrivacyPage() {
  return (
    <TextPage name="Privacy" title="Privacy at Elixderm">
      <p>Last updated: December 2026</p>

      <h2>Who we are</h2>
      <p>
        Elixderm is part of Innovative Beauty Lab Inc., {ADDRESS.street}, {ADDRESS.locality}. This
        page covers elixderm.com and the messages you send us.
      </p>

      <h2>What we collect, and why</h2>
      <ul>
        <li>
          <strong>Quote form:</strong> your name, email, product type, launch timeline and order size
          range. If you add them: company, target market, business stage, whether you have a brand,
          whether there is a product you want yours to be like, formula needs, packaging ideas and
          your description. We use this to answer you and prepare a quote.
        </li>
        <li>
          <strong>Short contact form:</strong> your name, email and project description, to answer you.
        </li>
        <li>
          <strong>Product brief:</strong> your name, email, brand name and product name; and, if you
          add them, your phone, address, who your customers are and product details (such as texture,
          scent, ingredients, sizes, price and where you sell). We use it to develop and quote your
          product.
        </li>
        <li>
          <strong>Chat assistant (Mochi):</strong> what you type. After you send the quote form, the
          assistant opens and receives your form answers, including your name, email and company, so
          it can reply about your project. If you write to it, we keep a copy of that conversation
          with your request, with its start and end times and whether you clicked to book a call. A
          conversation started on the Ask Mochi page is processed to answer you, and we do not save a
          copy of it. Please do not type sensitive personal information into the chat. The assistant
          is automated and its answers are not a quote.
        </li>
        <li>
          <strong>Booking a call:</strong> the link opens a Google Calendar booking page. Google and
          we receive your name, email and the time you choose. We match it by email address to your
          quote request, if you sent one, and an automatic email confirms the booking.
        </li>
        <li>
          <strong>Emails you send us:</strong> what you write and attach.
        </li>
        <li>
          <strong>How you found us:</strong> if you come from another site or from a link with campaign
          tags, your browser stores those tags, the site you came from, the first page you saw and the
          time. When you send a form within 30 days, this is sent and saved with your request, to
          learn which of our efforts bring inquiries. After 30 days we no longer use it, but it stays
          in your browser until you clear it or a later visit replaces it.
        </li>
        <li>
          <strong>Visit statistics:</strong> Google Analytics records pages viewed and actions such as
          starting or sending a form, with the site or campaign you came from. It uses cookies, which
          stay in your browser for up to two years unless you clear them, and receives technical
          details about your device and browser. You can block cookies in your browser.
        </li>
        <li>
          <strong>Technical data:</strong> the services that deliver the site receive your IP address
          and browser details, used to show the site and to limit misuse.
        </li>
      </ul>

      <h2>Who handles information for us</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Service</th>
            <th scope="col">What it does</th>
          </tr>
        </thead>
        <tbody>
          {SERVICES.map(({ name, role }) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{role}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        These companies may store or process information outside Canada, including in the United
        States. We do not sell your information.
      </p>
      <p>
        We also use software tools, including AI services, to help our team read inquiries and draft
        email replies. A person sends every reply.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep inquiries and chats that did not become a project for 24 months. We keep client and
        order records as long as the law requires.
      </p>

      <h2>See, correct or delete your information</h2>
      <p>
        Write to <PrivacyOfficer />. We may ask you to confirm it is you. You may withdraw consent at
        any time, subject to records we must keep.
      </p>

      <h2>Stopping emails</h2>
      <p>
        We email you to answer your request. To stop, reply &quot;stop&quot; to any email from us.
      </p>

      <h2>Questions or complaints</h2>
      <p>
        Write to <PrivacyOfficer />. If you are not satisfied, you may contact the Office of the
        Privacy Commissioner of Canada.
      </p>

      <h2>Changes</h2>
      <p>We will post any change on this page with a new date.</p>
    </TextPage>
  )
}
