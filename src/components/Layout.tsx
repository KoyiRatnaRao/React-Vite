import { NavLink, Outlet, useLocation } from 'react-router-dom'

const currentYear = new Date().getFullYear()

export default function Layout() {
  const isLoginPage = useLocation().pathname === '/'

  return (
    <div className={isLoginPage ? 'app-shell app-shell-login' : 'app-shell'}>
      {!isLoginPage && (
        <header className="site-header">
          <NavLink className="brand" to="/home" aria-label="Northstar home">
            <span className="brand-mark" aria-hidden="true">R</span>
            <span>Store<span className="brand-period">.</span></span>
          </NavLink>

          <nav className="site-nav" aria-label="Main navigation">
            <NavLink to="/home">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink className="nav-contact" to="/contact">Contact <span aria-hidden="true">↗</span></NavLink>
          </nav>
        </header>
      )}

      <main>
        <Outlet />
      </main>

      {!isLoginPage && (
        <footer className="site-footer">
          <span>© {currentYear} Northstar Studio</span>
          <span>Thoughtful design, made for what’s next.</span>
        </footer>
      )}
    </div>
  )
}
