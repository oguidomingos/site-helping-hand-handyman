import { ShieldCheck, BadgeCheck, Gem, Clock } from 'lucide-react'

const reasons = [
  {
    icon: ShieldCheck,
    title: '2-Year Repair Warranty',
    description: 'Every repair we complete is backed by a full two-year warranty for your peace of mind.',
  },
  {
    icon: BadgeCheck,
    title: '1-Year Labor Warranty',
    description: 'Our labor guarantee covers all workmanship for a full year after project completion.',
  },
  {
    icon: Gem,
    title: 'Quality Craftsmanship',
    description: 'We treat your home like our own, using premium materials and proven techniques on every job.',
  },
  {
    icon: Clock,
    title: 'On Time &amp; On Budget',
    description: 'Clear timelines and transparent pricing mean no surprises when the project wraps up.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="py-20 sm:py-28 bg-dark-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400 mb-2">
            Why Choose Us
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            The Helping Hand Difference
          </h2>
          <p className="mt-4 text-dark-300 max-w-2xl mx-auto">
            When you hire us, you get more than a handyman&mdash;you get a partner committed to
            protecting your investment.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="rounded-2xl border border-dark-800 bg-dark-950 p-6 text-center hover:border-brand-600/40 transition-colors"
            >
              <div className="mx-auto mb-4 inline-flex items-center justify-center h-12 w-12 rounded-xl bg-brand-600/10 text-brand-400">
                <r.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{r.title}</h3>
              <p className="text-sm leading-relaxed text-dark-400">{r.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
