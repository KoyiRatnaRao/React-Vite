import { Link } from 'react-router-dom'

type AccountPlaceholderProps = {
  title: string
  message: string
}

export default function AccountPlaceholder({ title, message }: AccountPlaceholderProps) {
  return (
    <section className="account-placeholder">
      <p className="eyebrow"><span className="eyebrow-dot" /> Store account</p>
      <h1>{title}</h1>
      <p>{message}</p>
      <Link className="text-link" to="/">Back to sign in <span aria-hidden="true">→</span></Link>
    </section>
  )
}
