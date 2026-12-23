import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import restaurant from '../data/restaurant.json'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-cream overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream to-olive-green/10" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-charcoal mb-4 tracking-tight">
          {restaurant.name.toUpperCase()}
        </h1>
        <p className="text-2xl md:text-3xl lg:text-4xl text-mustard font-medium mb-6">
          {restaurant.tagline}
        </p>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
          {restaurant.description}
        </p>
        <Link
          to="/menu"
          className="inline-flex items-center space-x-2 bg-chilli-red text-cream px-8 py-4 rounded-full font-semibold text-lg hover:bg-charcoal transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
        >
          <span>Explore the Menu</span>
          <ArrowRight size={20} />
        </Link>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-olive-green/20 to-transparent" />
    </section>
  )
}
