import LegalLayout from '../components/LegalLayout'
import { Link } from 'react-router-dom'

export default function Terms() {
  return (
    <LegalLayout title="Terms of Use" updated="December 2026">
      <section>
        <h2>Using this website</h2>
        <p>This website and its chat assistant are provided by ImpactX Marketing so you can learn about our services and contact us. Please use them lawfully and do not try to disrupt, overload or attack them.</p>
      </section>
      <section>
        <h2>Our services</h2>
        <p>Nothing on this site is a binding offer. Scope, timelines and fees for any project are agreed with you in writing before work begins. We cannot guarantee specific results, such as rankings, traffic, leads or sales.</p>
      </section>
      <section>
        <h2>Chat assistant</h2>
        <p>The assistant is an AI. It can make mistakes and does not give quotes or commit us to anything. Treat its answers as general information and confirm important details with us directly.</p>
      </section>
      <section>
        <h2>Our work and third-party sites</h2>
        <p>The projects shown on this site are concept projects that we built to demonstrate our approach. They link to external sites that we do not control, and we are not responsible for their content.</p>
      </section>
      <section>
        <h2>Ownership</h2>
        <p>The content, design and logo of this website belong to ImpactX Marketing. Please do not copy or reuse them without permission.</p>
      </section>
      <section>
        <h2>Liability</h2>
        <p>This website is provided as is. To the extent the law allows, ImpactX Marketing is not liable for losses that result from using it.</p>
      </section>
      <section>
        <h2>Questions</h2>
        <p>If you have a question about these terms, <Link to="/contact">contact us</Link>. See also our <Link to="/privacy">Privacy Policy</Link>.</p>
      </section>
    </LegalLayout>
  )
}
