import Hero from '../components/Hero'
import FeaturedMenu from '../components/FeaturedMenu'
import AboutSection from '../components/AboutSection'
import GallerySection from '../components/GallerySection'
import VisitSection from '../components/VisitSection'

export default function Home() {
  return (
    <div>
      <Hero />
      <FeaturedMenu />
      <AboutSection />
      <GallerySection />
      <VisitSection />
    </div>
  )
}
