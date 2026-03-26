import { ShieldCheck, Award, MapPin, HandHelping } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Left – info */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-400 mb-2">
              About Us
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Meet Jaurez Montgomery
            </h2>
            <p className="text-dark-300 leading-relaxed mb-4">
              As the owner of Helpme Handyman LLC, Jaurez Montgomery built Helping Hand Handyman on
              a simple promise: treat every home like it&rsquo;s your own. Based in Nashville, TN,
              Jaurez and his team specialize in home repairs, fencing, deck construction, general
              contracting, structural work, and interior finishing.
            </p>
            <p className="text-dark-300 leading-relaxed mb-6">
              With a strong commitment to quality craftsmanship and customer satisfaction, every
              project comes backed by a <strong className="text-white">2-year warranty on repairs</strong> and
              a <strong className="text-white">1-year warranty on labor</strong>&mdash;because you deserve
              work that lasts.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: ShieldCheck, text: '2-Year Repair Warranty' },
                { icon: Award, text: 'Licensed &amp; Insured' },
                { icon: MapPin, text: 'Nashville, TN' },
                { icon: HandHelping, text: 'Locally Owned' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2 text-sm text-dark-200">
                  <item.icon className="h-4 w-4 text-brand-400 shrink-0" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right – placeholder visual */}
          <div className="relative flex items-center justify-center">
            <div className="w-full aspect-[4/3] rounded-2xl bg-dark-800 border border-dark-700 flex items-center justify-center overflow-hidden">
              <div className="text-center p-8">
                <HandHelping className="h-20 w-20 text-brand-600/40 mx-auto mb-4" />
                <p className="text-dark-500 text-sm">Helping Hand Handyman</p>
                <p className="text-dark-600 text-xs mt-1">Nashville, TN</p>
              </div>
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-2xl bg-brand-600/10 border border-brand-600/20 -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
