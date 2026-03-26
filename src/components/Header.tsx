import { useState } from 'react'
import { HandHelping, Phone, Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-dark-950/80 backdrop-blur-lg border-b border-dark-800">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 text-white font-bold text-lg">
          <HandHelping className="h-7 w-7 text-brand-400" />
          <span>
            Helping Hand<span className="text-brand-400"> Handyman</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-dark-300 hover:text-brand-400 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <a
            href="tel:+16293956154"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-500 transition-colors"
          >
            <Phone className="h-4 w-4" />
            (629) 395-6154
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-dark-300 hover:text-white"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav className="md:hidden border-t border-dark-800 bg-dark-950/95 backdrop-blur-lg px-4 pb-4">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-dark-300 hover:text-brand-400 transition-colors border-b border-dark-800 last:border-0"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+16293956154"
            className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-500 transition-colors"
          >
            <Phone className="h-4 w-4" />
            (629) 395-6154
          </a>
        </nav>
      )}
    </header>
  )
}
