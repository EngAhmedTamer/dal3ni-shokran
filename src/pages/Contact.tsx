import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { IMG } from '../data/images'
import { PageHeader } from '../components/ui/PageHeader'
import { SmartImage } from '../components/ui/SmartImage'
import { Reveal } from '../components/ui/Reveal'
import { useStore } from '../context/StoreContext'

const faqs = [
  { q: 'How long does delivery take?', a: 'Next working day in Cairo & Giza, 2–4 working days elsewhere in Egypt. Free on orders over EGP 2,500.' },
  { q: 'Can I return or exchange?', a: 'Yes — unworn pieces in their original packaging can be returned or exchanged within 14 days. Earrings are final sale for hygiene reasons.' },
  { q: 'Will my jewelry tarnish?', a: 'Our vermeil is a thick 2.5-micron layer of 18k gold. Keep it dry and away from perfume and it will keep its glow for years.' },
  { q: 'Do you offer engraving?', a: 'Free engraving in Arabic or English on bar pendants and selected rings. Add your text in the order notes at checkout.' },
]

const contact = [
  { Icon: MapPin, label: 'Visit the atelier', value: '26 July St., Zamalek, Cairo' },
  { Icon: Phone, label: 'Call us', value: '+20 100 000 0000', href: 'tel:+201000000000' },
  { Icon: MessageCircle, label: 'WhatsApp', value: '+20 100 000 0000', href: 'https://wa.me/201000000000' },
  { Icon: Mail, label: 'Email', value: 'hello@dal3nishokran.com', href: 'mailto:hello@dal3nishokran.com' },
  { Icon: Clock, label: 'Opening hours', value: 'Sat – Thu · 11:00 – 22:00' },
]

export default function Contact() {
  const { notify } = useStore()
  const [form, setForm] = useState({ name: '', email: '', topic: 'Order enquiry', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Please tell us your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email.'
    if (form.message.trim().length < 10) next.message = 'A few more words, please (10+ characters).'
    setErrors(next)
    if (Object.keys(next).length) return
    setSent(true)
    notify({ tone: 'success', title: 'Message received', message: `Thank you, ${form.name.split(' ')[0]}` })
  }

  const field = (key: keyof typeof form) => ({
    id: `contact-${key}`,
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [key]: e.target.value })),
    'aria-invalid': !!errors[key],
    'aria-describedby': errors[key] ? `contact-${key}-error` : undefined,
  })

  return (
    <>
      <PageHeader title="Contact" arabic="كلمينا" description="Questions about an order, a gift, or a piece you've fallen for? Our client care team would love to help." crumbs={[{ label: 'Contact' }]} />

      <section className="container-luxe grid gap-14 py-16 md:py-24 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <Reveal>
          <SmartImage id={IMG.trenchCoat} alt="Woman in a trench coat leaning on a stone wall" width={900} className="arch mb-10 hidden aspect-[5/4] md:block" />
          <ul className="grid gap-6 sm:grid-cols-2">
            {contact.map(({ Icon, label, value, href }) => (
              <li key={label} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-champagne/60 text-champagne-deep">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.3} />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-cocoa-light">{label}</p>
                  {href ? (
                    <a href={href} className="link-underline mt-1 inline-block text-cocoa-dark" target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{value}</a>
                  ) : (
                    <p className="mt-1 text-cocoa-dark">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="bg-ivory p-6 sm:p-10">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div key="sent" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cocoa-dark text-champagne">
                  <Check className="h-7 w-7" />
                </span>
                <h2 className="mt-6 text-4xl">Shokran, {form.name.split(' ')[0]}!</h2>
                <p className="mt-3 max-w-sm text-cocoa-light">We've received your message and will reply to {form.email} within one working day.</p>
                <button onClick={() => { setSent(false); setForm({ name: '', email: '', topic: 'Order enquiry', message: '' }) }} className="btn btn-outline mt-8">
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0 }} className="space-y-7">
                <div>
                  <h2 className="text-4xl">Send us a note</h2>
                  <p className="mt-2 text-sm text-cocoa-light">We reply within one working day — usually much sooner.</p>
                </div>
                <div className="grid gap-7 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="text-[11px] uppercase tracking-[0.2em] text-cocoa">Full name</label>
                    <input {...field('name')} className="field" placeholder="Nour Ahmed" autoComplete="name" />
                    {errors.name && <p id="contact-name-error" className="mt-1.5 text-sm text-[#9C3D2E]">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="text-[11px] uppercase tracking-[0.2em] text-cocoa">Email</label>
                    <input {...field('email')} type="email" className="field" placeholder="you@example.com" autoComplete="email" />
                    {errors.email && <p id="contact-email-error" className="mt-1.5 text-sm text-[#9C3D2E]">{errors.email}</p>}
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-topic" className="text-[11px] uppercase tracking-[0.2em] text-cocoa">Topic</label>
                  <select {...field('topic')} className="field cursor-pointer">
                    {['Order enquiry', 'Returns & exchanges', 'Gifting & engraving', 'Bridal appointment', 'Press & partnerships'].map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-message" className="text-[11px] uppercase tracking-[0.2em] text-cocoa">Message</label>
                  <textarea {...field('message')} rows={5} className="field h-auto resize-none py-3" placeholder="How can we spoil you today?" />
                  {errors.message && <p id="contact-message-error" className="mt-1.5 text-sm text-[#9C3D2E]">{errors.message}</p>}
                </div>
                <button type="submit" className="btn btn-dark w-full sm:w-auto">
                  Send message <Send className="h-4 w-4" strokeWidth={1.4} />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </section>

      <section className="bg-ivory py-20">
        <div className="container-luxe grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <p className="eyebrow mb-4">Good to know</p>
            <h2 className="text-4xl md:text-5xl">Frequently asked</h2>
          </Reveal>
          <div className="divide-y divide-sand border-y border-sand">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-2xl text-cocoa-dark [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-2xl text-champagne-deep transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-cocoa-light">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
