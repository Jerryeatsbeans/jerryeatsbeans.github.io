import { useState, type ReactNode } from 'react'
import { socialLinks } from './SocialIcons'

const navigation = [
  { label: 'Our work', href: '/#projects' },
  { label: 'Portfolio', href: '/portfolio.html' },
  { label: 'The studio', href: '/#about' },
  { label: 'The team', href: '/#team' },
  { label: 'Community', href: '/#community' },
]

const discord = 'https://discord.gg/vup4jcZguT'

function Brand() {
  return (
    <a className="brand" href="/#top" aria-label="Bean Bowl Studios home">
      <img src="/public/images/beanbowl-transparent.png" alt="" />
      <span>bean bowl<span>studios</span></span>
    </a>
  )
}

export default function SiteLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div id="top" className="site">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="header">
        <div className="container header-inner">
          <Brand />
          <nav className={`navigation ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
            ))}
            <a className="button button-lime mobile-community" href={discord}>Join the community <span aria-hidden="true">↗</span></a>
          </nav>
          <a className="button button-lime header-cta" href={discord}>Join the community <span aria-hidden="true">↗</span></a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      {children}
      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div><Brand /><p>Small studio. Big worlds.<br />Made with a whole lot of heart.</p></div>
            <div><h2>FIND YOUR WAY</h2>{navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div>
            <div><h2>COME SAY HELLO</h2>{socialLinks.map((link) => <a key={link.label} href={link.href}>{link.label} <span aria-hidden="true">↗</span></a>)}</div>
            <div className="footer-note">Thanks for being<br />part of our world. <span>✳</span></div>
          </div>
          <div className="footer-bottom"><span>© BEAN BOWL STUDIOS</span><span>NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.</span><a href="#top">BACK TO TOP ↑</a></div>
        </div>
      </footer>
    </div>
  )
}
