import { Link } from 'react-router-dom'

export default function About() {
  return (
    <section className="subpage">
      <p className="eyebrow"><span className="eyebrow-dot" /> A little about us</p>
      <h1>Small team.<br /><span>Wide horizons.</span></h1>
      <div className="subpage-body">
        <p className="subpage-lede">Northstar is an independent creative studio for people building a more thoughtful future.</p>
        <div>
          <p>We bring strategy, design, and technology together to make ideas clear and useful. Our approach is hands-on, collaborative, and shaped around the people we work with.</p>
          <p>There’s no big-agency playbook here. Just good questions, considered craft, and a shared belief that the best work should make a difference.</p>
          <Link className="text-link" to="/contact">Tell us what you’re working on <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  )
}
