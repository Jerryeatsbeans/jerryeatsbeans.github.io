import Logo from './Logo'
import { socialLinks } from './SocialIcons'

const footerLinks = [
  { label: 'Projects', id: 'projects' },
  { label: 'Team', id: 'team' },
  { label: 'About', id: 'about' },
  { label: 'Community', id: 'community' },
  { label: 'Contact', id: 'contact' },
]

export default function Footer() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="mx-auto max-w-6xl px-4 pb-10 pt-4 sm:px-6">
      <div className="rounded-chunky border-3 border-surface-2 bg-surface px-6 py-10 sm:px-10">
        <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:items-start lg:justify-between lg:text-left">
          <div className="flex flex-col items-center gap-3 lg:items-start">
            <Logo className="h-12 w-12 object-contain" />
            <p className="font-display text-base font-bold text-white">Bean Bowl Studios</p>
            <p className="text-sm text-muted">Small studio. Big worlds.</p>
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className="text-sm font-semibold text-muted transition-colors hover:text-yellow"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-black bg-surface-2 text-muted transition-colors hover:border-pink hover:text-pink"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t-2 border-surface-2 pt-6 text-center text-xs text-muted">
          © Bean Bowl Studios. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
