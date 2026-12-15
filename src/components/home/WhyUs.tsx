import { Gem, Lock, Sparkles, Truck } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const reasons = [
  { Icon: Gem, title: 'Premium quality', text: '18k gold vermeil, freshwater pearls and Italian leather — finished by hand and built to last.' },
  { Icon: Sparkles, title: 'Exclusive designs', text: 'Designed in our Cairo atelier in small runs, so your pieces feel personal, never mass-made.' },
  { Icon: Lock, title: 'Secure shopping', text: 'Encrypted checkout, card, Fawry, InstaPay or cash on delivery — whatever feels easiest.' },
  { Icon: Truck, title: 'Fast delivery', text: 'Next-day in Cairo & Giza, 2–4 days nationwide, wrapped in our signature cream box.' },
]

export function WhyUs() {
  return (
    <section className="container-luxe py-20 md:py-28">
      <SectionHeading align="center" eyebrow="The Dal3ni promise" arabic="وعدنا ليكي" title={<>Why women choose <em className="text-champagne-deep">us</em></>} />
      <div className="grid gap-px overflow-hidden border border-sand bg-sand sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map(({ Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.08} className="h-full">
            <div className="group relative h-full bg-cream p-8 transition-colors duration-500 hover:bg-ivory md:p-10">
              <span className="mb-8 flex h-14 w-14 items-center justify-center rounded-full border border-champagne/60 text-champagne-deep transition-all duration-500 group-hover:bg-cocoa-dark group-hover:text-champagne">
                <Icon className="h-6 w-6" strokeWidth={1.1} />
              </span>
              <h3 className="text-[26px] leading-tight">{title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-cocoa-light">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
