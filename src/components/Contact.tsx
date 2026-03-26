import { useState, type FormEvent } from 'react'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-20 sm:py-28 bg-dark-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400 mb-2">
            Contact Us
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Get Your Free Estimate
          </h2>
          <p className="mt-4 text-dark-300 max-w-2xl mx-auto">
            Fill out the form below or give us a call. We typically respond within 24&nbsp;hours.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-5">
          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="rounded-2xl border border-brand-600/30 bg-brand-600/10 p-10 text-center">
                <p className="text-xl font-semibold text-white mb-2">Thank you!</p>
                <p className="text-dark-300">
                  We&rsquo;ve received your request and will reach out soon.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-dark-800 bg-dark-950 p-6 sm:p-8 space-y-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-dark-200 mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      className="w-full rounded-lg border border-dark-700 bg-dark-800 px-4 py-2.5 text-sm text-white placeholder:text-dark-500 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-dark-200 mb-1.5">
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      className="w-full rounded-lg border border-dark-700 bg-dark-800 px-4 py-2.5 text-sm text-white placeholder:text-dark-500 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                      placeholder="(615) 555-0123"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-dark-200 mb-1.5">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="w-full rounded-lg border border-dark-700 bg-dark-800 px-4 py-2.5 text-sm text-white placeholder:text-dark-500 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-dark-200 mb-1.5">
                    Service Needed
                  </label>
                  <select
                    id="service"
                    required
                    className="w-full rounded-lg border border-dark-700 bg-dark-800 px-4 py-2.5 text-sm text-white focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  >
                    <option value="">Select a service</option>
                    <option>Home Repairs</option>
                    <option>Fencing</option>
                    <option>Decks</option>
                    <option>General Contracting</option>
                    <option>Structural Work</option>
                    <option>Interior Finishing</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-dark-200 mb-1.5">
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    className="w-full rounded-lg border border-dark-700 bg-dark-800 px-4 py-2.5 text-sm text-white placeholder:text-dark-500 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-500 transition-colors"
                >
                  <Send className="h-4 w-4" />
                  Send Request
                </button>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            {[
              {
                icon: Phone,
                label: 'Phone',
                value: '(629) 395-6154',
                href: 'tel:+16293956154',
              },
              {
                icon: Mail,
                label: 'Email',
                value: 'Helpme.handymanllc@gmail.com',
                href: 'mailto:Helpme.handymanllc@gmail.com',
              },
              {
                icon: MapPin,
                label: 'Service Area',
                value: 'Nashville, TN &amp; Surrounding Areas',
              },
              {
                icon: Clock,
                label: 'Hours',
                value: 'Mon \u2013 Sat: 7 AM \u2013 6 PM',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 rounded-2xl border border-dark-800 bg-dark-950 p-5"
              >
                <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-brand-600/10 text-brand-400 shrink-0">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-dark-500 mb-1">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-sm font-medium text-white hover:text-brand-400 transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-white">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
