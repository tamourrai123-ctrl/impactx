import LegalLayout from '../components/LegalLayout'
import { Link } from 'react-router-dom'

export default function Privacy() {
  return (
    <LegalLayout title="Privacy Policy" updated="December 2026">
      <section>
        <h2>Who we are</h2>
        <p>This website is operated by ImpactX Marketing. It presents our web development, Google Ads and AI automation services and lets visitors contact us.</p>
      </section>
      <section>
        <h2>What we collect</h2>
        <ul>
          <li><strong>Contact form.</strong> Name, email address, optional business name, the service you are interested in and your project details.</li>
          <li><strong>Chat assistant.</strong> The messages you type to the assistant. If you choose to share your details, the assistant shows them to you first, and they are sent to us only when you press the confirm button.</li>
          <li><strong>Technical data.</strong> Your IP address is used temporarily to limit abuse, such as repeated chat requests. We do not use advertising or analytics cookies on this site.</li>
        </ul>
      </section>
      <section>
        <h2>How we use it</h2>
        <p>We use what you send to reply to your enquiry, understand your project and, if you ask, propose work. We do not sell your information.</p>
      </section>
      <section>
        <h2>Services that process your data</h2>
        <ul>
          <li>Web3Forms delivers contact form submissions to our inbox.</li>
          <li>Groq provides the AI model that writes the chat assistant's replies, so your chat messages are sent to it.</li>
          <li>Brevo sends us an email when you confirm your details in the chat.</li>
          <li>Hostinger hosts this website.</li>
        </ul>
        <p>We do not keep your chat or form messages in a database of our own. They exist in our email inbox and in these providers' systems under their own policies.</p>
      </section>
      <section>
        <h2>Your choices</h2>
        <p>You can ask us to see, correct or delete the information you sent us. Use the <Link to="/contact">contact form</Link> and say what you need.</p>
      </section>
      <section>
        <h2>Changes</h2>
        <p>If we change how this site handles information, we will update this page and its date.</p>
      </section>
    </LegalLayout>
  )
}
