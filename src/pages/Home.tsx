import { Link, useLocation } from 'react-router-dom'
import Success from './Popups/Success'

const highlights = [
  { number: '01', title: 'Find your focus', text: 'We turn big ideas into clear, confident direction.' },
  { number: '02', title: 'Make it matter', text: 'We create useful experiences people love to come back to.' },
  { number: '03', title: 'Move forward', text: 'We help good teams bring their next chapter to life.' },
]

export default function Home() {
  const location = useLocation()
  const loginSuccess =
    typeof location.state === 'object' &&
    location.state !== null &&
    'loginSuccess' in location.state &&
    location.state.loginSuccess === true

  return (
    <>
      <Success
        key={location.key}
        props={{
          issuccess: loginSuccess,
          successMessage: 'Login successful!',
          backgroundColor: '#d4edda',
        }}
      />
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> Independent creative studio</p>
          <h1>Make room<br />for <span>what’s next.</span></h1>
          <p className="hero-description">
            We help ambitious people turn bright ideas into meaningful brands and digital experiences.
          </p>
          <Link className="button button-dark" to="/about">Get to know us <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="hero-art" role="img" aria-label="Abstract sunset over a landscape">
          <div className="sun" />
          <div className="landscape landscape-back" />
          <div className="landscape landscape-front" />
          <span className="art-caption">A little perspective<br />changes everything.</span>
          <span className="art-index">35° 41′ 22″ N</span>
        </div>
        <div className="hero-note"><span>Scroll to explore</span><span aria-hidden="true">↓</span></div>
      </section>

      <section className="intro-section">
        <div className="section-label"><span>01</span> A good place to begin</div>
        <div className="intro-content">
          <h2>Good work starts with a better question.</h2>
          <div>
            <p>We’re a small, curious team partnering with people who want to make a positive difference. Clear thinking, considered craft, and a little bit of courage—that’s how we get there.</p>
            <Link className="text-link" to="/about">A bit more about us <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="highlights-section">
        <div className="section-label"><span>02</span> How we help</div>
        <div className="highlight-grid">
          {highlights.map((item) => (
            <article className="highlight-card" key={item.number}>
              <span className="highlight-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <p className="eyebrow">Have a good one in mind?</p>
        <h2>Let’s make it<br /><span>happen.</span></h2>
        <Link className="button button-light" to="/contact">Start a conversation <span aria-hidden="true">↗</span></Link>
      </section>
    </>
  )
}
