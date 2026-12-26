import { Link } from 'react-router-dom'

export default function Contact() {
  return (
    <section className="subpage contact-page">
      <p className="eyebrow"><span className="eyebrow-dot" /> Your next step</p>
      <h1>Good things<br />start with <span>hello.</span></h1>
      <div className="subpage-body">
        <p className="subpage-lede">Have a project, a question, or just a hunch? We’d love to hear about it.</p>
        <div className="contact-card">
          <span className="contact-label">Write us a note</span>
          <a className="contact-email" href="mailto:hello@northstar.studio">hello@northstar.studio <span aria-hidden="true">↗</span></a>
          <p>We usually get back to you within two working days.</p>
          <Link className="text-link" to="/">Back to the beginning <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  )
}
