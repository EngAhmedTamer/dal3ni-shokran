import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { IMG } from '../../data/images'
import { SmartImage } from '../ui/SmartImage'
import { Reveal } from '../ui/Reveal'

export function EditorialBanner() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-8%', '8%'])

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-cocoa-dark" aria-labelledby="editorial-title">
      <div className="grid min-h-[640px] lg:grid-cols-2">
        <div className="relative min-h-[460px] overflow-hidden">
          <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
            <SmartImage id={IMG.portraitChains} alt="Woman wearing sculptural gold chains in dramatic light" width={1400} fallbackTone="dark" className="h-full w-full" />
          </motion.div>
        </div>
        <div className="relative flex items-center bg-[#2E1C13] px-6 py-16 sm:px-12 lg:px-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(216,185,135,0.16),transparent_55%)]" />
          <Reveal className="relative max-w-lg text-cream">
            <p className="eyebrow mb-6 !text-champagne">The Noir Soirée edit</p>
            <p className="font-arabic text-3xl text-champagne-light" lang="ar">ليلة تتحكي</p>
            <h2 id="editorial-title" className="mt-2 text-5xl leading-[1] text-cream md:text-[68px]">
              Made for nights <em className="text-champagne">worth retelling.</em>
            </h2>
            <p className="mt-6 text-[16px] leading-relaxed text-cream/75">
              Sculptural chains, smoky oud and polished gold. Our evening edit is designed to be noticed from across the room and remembered long after.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link to="/collections" className="btn btn-gold">
                Discover the edit <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
              </Link>
              <p className="text-sm text-cream/60">Up to <span className="font-display text-2xl text-champagne">20%</span> off selected pieces</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
