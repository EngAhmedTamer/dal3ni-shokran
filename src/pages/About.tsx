import { Link } from 'react-router-dom'
import { ArrowRight, Gem, HandHeart, Leaf } from 'lucide-react'
import { IMG } from '../data/images'
import { PageHeader } from '../components/ui/PageHeader'
import { SmartImage } from '../components/ui/SmartImage'
import { Reveal } from '../components/ui/Reveal'

const values = [
  { Icon: Gem, title: 'Crafted to keep', text: 'Thick 18k vermeil over sterling silver, real freshwater pearls and full-grain leather. We design for years, not seasons.' },
  { Icon: HandHeart, title: 'Made by hand in Egypt', text: 'Our filigree is shaped by third-generation artisans in Khan el-Khalili; every piece is checked in our Zamalek atelier.' },
  { Icon: Leaf, title: 'Thoughtfully packed', text: 'Recycled cream boxes, cotton pouches and no single-use plastic — because a little extra shouldn’t cost the earth.' },
]

const milestones = [
  { year: '2021', text: 'A pair of hoops, an Instagram page and a name that made everyone smile.' },
  { year: '2023', text: 'Our first atelier opens in Zamalek, with a workshop for engraving and repairs.' },
  { year: '2025', text: 'Watches, leather and our first fragrance, Oud & Rose, join the family.' },
  { year: '2026', text: 'Over 40,000 orders delivered across Egypt, each in its signature cream box.' },
]

export default function About() {
  return (
    <>
      <PageHeader title="Our story" arabic="حكايتنا" description="A Cairo brand built on one simple belief: every woman deserves a little extra." crumbs={[{ label: 'About' }]} />

      <section className="container-luxe grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <SmartImage id={IMG.portraitBun} alt="Woman with a sleek bun wearing fine gold jewelry" width={1000} className="arch aspect-[4/5]" />
          <div className="glass absolute -bottom-8 right-4 max-w-[240px] p-5 shadow-card sm:-right-6">
            <p className="font-arabic text-2xl text-champagne-deep" lang="ar">دلعني شكراً</p>
            <p className="mt-1 text-sm leading-snug text-cocoa">literally: “spoil me, thank you.”</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow mb-5">Since 2021 · Cairo</p>
          <h2 className="text-4xl leading-[1.05] md:text-6xl">
            A name that started as a <em className="text-champagne-deep">joke</em> between friends.
          </h2>
          <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-cocoa-light">
            <p>
              Every time one of us bought something beautiful “just because”, the others would laugh: <em>dal3ni shokran</em> — spoil me, thank you. It became our motto for every small, joyful indulgence.
            </p>
            <p>
              So we built a house around it: accessories with the finish of a luxury maison, priced for real life, and designed for the women of Cairo, Alexandria and beyond who know that the right earrings can change the whole day.
            </p>
          </div>
          <p className="mt-8 font-display text-2xl italic text-cocoa-dark">— The founders</p>
        </Reveal>
      </section>

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-luxe">
          <Reveal className="mb-14 max-w-2xl">
            <p className="eyebrow mb-4">What we stand for</p>
            <h2 className="text-4xl md:text-[52px]">Luxury, the Egyptian way</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {values.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="h-full border-t border-champagne-deep/40 pt-8">
                  <Icon className="mb-6 h-8 w-8 text-champagne-deep" strokeWidth={1.1} />
                  <h3 className="text-3xl">{title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-cocoa-light">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-luxe grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <p className="eyebrow mb-4">The journey</p>
          <h2 className="text-4xl md:text-[52px]">From one pair of hoops to a whole house</h2>
          <SmartImage id={IMG.coatStreet} alt="Woman in a camel coat on a city street" width={800} className="mt-10 hidden aspect-[4/3] lg:block" />
        </Reveal>
        <ol className="relative border-l border-sand pl-8">
          {milestones.map((m, i) => (
            <Reveal key={m.year} delay={i * 0.08}>
              <li className="relative pb-12 last:pb-0">
                <span className="absolute -left-[37px] top-2 h-[9px] w-[9px] rotate-45 bg-champagne-deep" />
                <p className="font-display text-5xl text-champagne-deep">{m.year}</p>
                <p className="mt-2 max-w-md text-[16px] leading-relaxed text-cocoa">{m.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="bg-cocoa-dark py-20 text-center text-cream">
        <Reveal className="container-luxe">
          <p className="font-arabic text-3xl text-champagne" lang="ar">يلا نتدلع</p>
          <h2 className="mx-auto mt-2 max-w-2xl text-4xl text-cream md:text-6xl">Ready for your little extra?</h2>
          <Link to="/shop" className="btn btn-gold mt-10">
            Shop the boutique <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
          </Link>
        </Reveal>
      </section>
    </>
  )
}
