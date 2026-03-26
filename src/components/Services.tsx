import { Wrench, Fence, TreePalm, HardHat, Building2, PaintBucket } from 'lucide-react'

const services = [
  {
    icon: Wrench,
    title: 'Home Repairs',
    description:
      'Drywall patches, door fixes, plumbing touch-ups, and every small job your house has been putting off.',
  },
  {
    icon: Fence,
    title: 'Fencing',
    description:
      'Wood, vinyl, and metal fencing installed or repaired to keep your property secure and looking sharp.',
  },
  {
    icon: TreePalm,
    title: 'Decks',
    description:
      'Custom deck builds, repairs, and staining to create the perfect outdoor living space for your family.',
  },
  {
    icon: HardHat,
    title: 'General Contracting',
    description:
      'Full-scope project management for renovations and remodels, handled from start to finish.',
  },
  {
    icon: Building2,
    title: 'Structural Work',
    description:
      'Load-bearing walls, framing, and foundation-level repairs performed to code with expert precision.',
  },
  {
    icon: PaintBucket,
    title: 'Interior Finishing',
    description:
      'Trim, molding, painting, and detail work that gives every room a polished, move-in-ready feel.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400 mb-2">
            What We Do
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Our Services
          </h2>
          <p className="mt-4 text-dark-300 max-w-2xl mx-auto">
            Whether it&rsquo;s a quick repair or a full-scale project, we bring the same level of care
            and craftsmanship to every job.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl border border-dark-800 bg-dark-900 p-6 hover:border-brand-600/40 transition-colors"
            >
              <div className="mb-4 inline-flex items-center justify-center h-12 w-12 rounded-xl bg-brand-600/10 text-brand-400 group-hover:bg-brand-600/20 transition-colors">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
              <p className="text-sm leading-relaxed text-dark-400">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
