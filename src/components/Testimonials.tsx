import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Marcus T.',
    location: 'East Nashville, TN',
    text: 'Jaurez and his crew replaced our old fence in two days flat. The quality is outstanding and they cleaned up everything before they left. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Sarah K.',
    location: 'Hermitage, TN',
    text: 'We hired Helping Hand for a full deck build and couldn\u2019t be happier. The 2-year warranty gave us total peace of mind. Professional from start to finish.',
    rating: 5,
  },
  {
    name: 'David &amp; Lisa R.',
    location: 'Antioch, TN',
    text: 'After getting three quotes, Helping Hand was the most transparent and fairly priced. They fixed our drywall, patched the ceiling, and painted\u2014looks brand new.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-dark-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400 mb-2">
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            What Our Clients Say
          </h2>
        </div>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-dark-800 bg-dark-950 p-6 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-brand-400 text-brand-400" />
                ))}
              </div>

              <p className="text-dark-300 text-sm leading-relaxed flex-1">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="mt-4 pt-4 border-t border-dark-800">
                <p className="font-semibold text-white text-sm">{t.name}</p>
                <p className="text-xs text-dark-500">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
