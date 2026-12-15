/** Small brand marks (Lucide no longer ships brand icons). */
type P = { className?: string }

export const InstagramIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={className} aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
  </svg>
)
export const FacebookIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4a20 20 0 0 0-2.2-.1c-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
  </svg>
)
export const TikTokIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M16.6 3c.3 2.1 1.6 3.6 3.7 3.8v2.8a7 7 0 0 1-3.7-1.2v6.1a5.5 5.5 0 1 1-5.5-5.5c.3 0 .6 0 .9.1v2.9a2.7 2.7 0 1 0 1.9 2.6V3h2.7Z" />
  </svg>
)
export const PinterestIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M12 2.5a9.5 9.5 0 0 0-3.5 18.3c-.1-.8-.2-2 0-2.8l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.8-2.5.9 0 1.3.6 1.3 1.4 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.9 1.6 1.9 1.9 0 3.3-2 3.3-4.9 0-2.6-1.9-4.4-4.5-4.4-3.1 0-4.9 2.3-4.9 4.7 0 .9.4 1.9.8 2.5l.1.4-.3 1.2c0 .2-.2.3-.4.2-1.4-.7-2.2-2.7-2.2-4.3 0-3.5 2.6-6.8 7.4-6.8 3.9 0 6.9 2.8 6.9 6.5 0 3.9-2.4 7-5.8 7-1.1 0-2.2-.6-2.6-1.3l-.7 2.7c-.3 1-1 2.2-1.4 3A9.5 9.5 0 1 0 12 2.5Z" />
  </svg>
)

export const socials = [
  { name: 'Instagram', href: 'https://instagram.com', Icon: InstagramIcon },
  { name: 'TikTok', href: 'https://tiktok.com', Icon: TikTokIcon },
  { name: 'Facebook', href: 'https://facebook.com', Icon: FacebookIcon },
  { name: 'Pinterest', href: 'https://pinterest.com', Icon: PinterestIcon },
]

/** Payment method badges, drawn as simple wordmarks. */
export function PaymentBadges({ className }: P) {
  const badge = 'flex h-8 min-w-[52px] items-center justify-center rounded-[4px] bg-cream px-2 text-[10px] font-medium text-cocoa-dark'
  return (
    <ul className={className} aria-label="Accepted payment methods">
      <li className={badge}>
        <span className="font-sans text-[13px] font-semibold italic tracking-tight text-[#1A1F71]">VISA</span>
      </li>
      <li className={badge} aria-label="Mastercard">
        <svg viewBox="0 0 36 22" className="h-5" aria-hidden>
          <circle cx="13" cy="11" r="8" fill="#EB001B" />
          <circle cx="23" cy="11" r="8" fill="#F79E1B" fillOpacity=".9" />
        </svg>
      </li>
      <li className={badge}>
        <span className="text-[11px] font-semibold text-[#0E6B3A]">meeza</span>
      </li>
      <li className={badge}>
        <span className="text-[11px] font-semibold text-[#F7A800]">Fawry</span>
      </li>
      <li className={badge}>
        <span className="text-[11px] font-semibold text-[#5B2D8F]">InstaPay</span>
      </li>
      <li className={badge}>
        <span className="text-[10px] uppercase tracking-wider">Cash on delivery</span>
      </li>
    </ul>
  )
}
