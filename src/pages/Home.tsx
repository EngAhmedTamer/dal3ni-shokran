import { Hero } from '../components/home/Hero'
import { CategoryGrid } from '../components/home/CategoryGrid'
import { NewArrivals } from '../components/home/NewArrivals'
import { BestSellers } from '../components/home/BestSellers'
import { EditorialBanner } from '../components/home/EditorialBanner'
import { WhyUs } from '../components/home/WhyUs'
import { Newsletter } from '../components/home/Newsletter'

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <NewArrivals />
      <BestSellers />
      <WhyUs />
      <EditorialBanner />
      <Newsletter />
    </>
  )
}
