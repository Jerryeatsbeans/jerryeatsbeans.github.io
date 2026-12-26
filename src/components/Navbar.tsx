import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from './Logo'
import { socialLinks } from './SocialIcons'
import { useActiveSection } from '../hooks/useActiveSection'

const navItems = [
  { label: 'Projects', id: 'projects' },
  { label: 'Team', id: 'team' },
  { label: 'About', id: 'about' },
  { label: 'Community', id: 'community' },
  { label: 'Contact', id: 'contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(navItems.map((item) => item.id))

  const handleNavClick = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="sticky top-3 z-50 px-3 sm:top-4 sm:px-6">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border-3 border-black bg-surface/95 px-4 py-2.5 shadow-[0_6px_0_0_#000] backdrop-blur sm:px-6 sm:py-3">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="flex shrink-0 items-center gap-2"
        >
          <Logo className="h-10 w-10 object-contain sm:h-11 sm:w-11" />
          <span className="hidden font-display text-lg font-bold text-white sm:block">
            Bean Bowl
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`rounded-full px-4 py-2 font-display text-sm font-semibold transition-colors duration-300 ${
                  active === item.id ? 'bg-pink text-black' : 'text-white hover:text-yellow'
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-1.5 lg:flex">
          {socialLinks.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-black bg-surface-2 text-muted transition-all hover:-translate-y-0.5 hover:border-yellow hover:text-yellow"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border-3 border-black bg-yellow text-black lg:hidden"
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1">
            <span
              className={`h-0.5 w-5 bg-black transition-transform ${open ? 'translate-y-1.5 rotate-45' : ''}`}
            />
            <span className={`h-0.5 w-5 bg-black transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span
              className={`h-0.5 w-5 bg-black transition-transform ${open ? '-translate-y-1.5 -rotate-45' : ''}`}
            />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-3xl border-3 border-black bg-surface p-4 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full rounded-2xl px-4 py-3 text-left font-display text-base font-semibold ${
                      active === item.id ? 'bg-pink text-black' : 'text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center gap-2 border-t-2 border-surface-2 pt-4">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-black bg-surface-2 text-muted"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
