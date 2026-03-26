import { HandHelping, Phone, Mail, MapPin } from 'lucide-react'

const serviceLinks = [
  'Home Repairs',
  'Fencing',
  'Decks',
  'General Contracting',
  'Structural Work',
  'Interior Finishing',
]

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-dark-800 bg-dark-950 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {/* Col 1 – Brand */}
          <div>
            <a href="#" className="flex items-center gap-2 text-white font-bold text-lg mb-4">
              <HandHelping className="h-6 w-6 text-brand-400" />
              <span>
                Helping Hand<span className="text-brand-400"> Handyman</span>
              </span>
            </a>
            <p className="text-sm text-dark-400 leading-relaxed">
              Nashville&rsquo;s trusted handyman service. Quality craftsmanship backed by a 2-year
              warranty on repairs.
            </p>
          </div>

          {/* Col 2 – Services */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-widest mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm text-dark-400 hover:text-brand-400 transition-colors"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 – Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-widest mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-dark-400 hover:text-brand-400 transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 – Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-widest mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+16293956154"
                  className="flex items-center gap-2 text-sm text-dark-400 hover:text-brand-400 transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  (629) 395-6154
                </a>
              </li>
              <li>
                <a
                  href="mailto:Helpme.handymanllc@gmail.com"
                  className="flex items-center gap-2 text-sm text-dark-400 hover:text-brand-400 transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  Helpme.handymanllc@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-dark-400">
                <MapPin className="h-4 w-4 shrink-0" />
                Nashville, TN
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-dark-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-dark-500">
            &copy; {new Date().getFullYear()} Helpme Handyman LLC. All rights reserved.
          </p>
          <p className="text-xs text-dark-600">
            Serving Nashville, TN &amp; Surrounding Areas
          </p>
        </div>
      </div>
    </footer>
  )
}
