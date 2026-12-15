import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container-luxe flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-arabic text-4xl text-champagne-deep" lang="ar">يا خبر!</p>
      <h1 className="mt-2 font-display text-[120px] leading-none text-cocoa-dark/15">404</h1>
      <h2 className="-mt-6 text-4xl">This page went shopping without us</h2>
      <p className="mt-4 max-w-md text-cocoa-light">The piece or page you're looking for has moved or sold out. Let's find you something just as lovely.</p>
      <Link to="/shop" className="btn btn-dark mt-10">Back to the boutique</Link>
    </section>
  )
}
