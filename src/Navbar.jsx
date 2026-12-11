import { useState } from 'react'
import menuSVG from './assets/menu.svg?react'
import logoSVG from './assets/logo_colored.svg?react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Learning path', href: '#branches' },
  { label: 'Features', href: '#features' },
  { label: 'Our vision', href: '#vision' },
  { label: 'FAQ', href: '#faq' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <a className="navbar-brand" href="#home" aria-label="NandFlow home">
          <img src={logoSVG} alt="" width="40" height="40" />
          <span>NandFlow</span>
        </a>

        <ul className="navbar-links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <a className="navbar-cta" href="#branches">Start learning <span aria-hidden="true">→</span></a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <img src={menuSVG} alt="" width="28" height="28" />
        </button>

        <div
          className={`mobile-navigation${menuOpen ? ' mobile-navigation-open' : ''}`}
          id="mobile-navigation"
          hidden={!menuOpen}
        >
          {links.map((link) => (
            <a href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="mobile-navigation-cta" href="#branches" onClick={() => setMenuOpen(false)}>
            Start learning <span aria-hidden="true">→</span>
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
