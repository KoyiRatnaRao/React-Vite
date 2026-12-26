import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="eyebrow"><span className="eyebrow-dot" /> 404 · Off the map</p>
      <h1>This page took<br />the <span>scenic route.</span></h1>
      <p>We couldn’t find the page you were looking for.</p>
      <Link className="button button-dark" to="/">Back to home <span aria-hidden="true">↗</span></Link>
    </section>
  )
}
