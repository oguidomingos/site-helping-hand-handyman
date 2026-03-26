import { ShieldCheck, Phone, ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-44 lg:pb-36">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-brand-600/15 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-600/30 bg-brand-600/10 px-4 py-1.5 text-sm text-brand-400 mb-6">
          <ShieldCheck className="h-4 w-4" />
          2-Year Warranty on Repairs &middot; Nashville, TN
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
          Your Home Deserves a{' '}
          <span className="text-brand-400">Helping Hand</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg sm:text-xl text-dark-300 max-w-2xl mx-auto leading-relaxed">
          From home repairs and fencing to decks, structural work, and interior finishing&mdash;Nashville&rsquo;s
          trusted handyman delivers quality craftsmanship backed by a{' '}
          <strong className="text-white">2-year warranty on repairs</strong> and a{' '}
          <strong className="text-white">1-year warranty on labor</strong>.
        </p>

        {/* CTA buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="tel:+16293956154"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-brand-600/25 hover:bg-brand-500 transition-colors"
          >
            <Phone className="h-5 w-5" />
            Call (629) 395-6154
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg border border-dark-600 bg-dark-800 px-6 py-3 text-base font-semibold text-dark-200 hover:bg-dark-700 hover:text-white transition-colors"
          >
            Request a Free Estimate
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
