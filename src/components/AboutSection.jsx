import { Link } from 'react-router-dom'
import restaurant from '../data/restaurant.json'

export default function AboutSection() {
  return (
    <section className="py-16 md:py-24 bg-olive-green text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Our Story
            </h2>
            <p className="text-lg text-gray-200 mb-6 leading-relaxed">
              {restaurant.story}
            </p>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Every month, we rotate our menu to bring you fresh, exciting dishes inspired by the vibrant street food culture of Delhi, adapted with local Scottish ingredients and flavours.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center space-x-2 bg-mustard text-charcoal px-8 py-3 rounded-full font-semibold hover:bg-cream transition-all duration-300"
            >
              <span>Learn More About Us</span>
            </Link>
          </div>
          <div className="relative">
            <div className="bg-cream/20 rounded-2xl p-8 backdrop-blur-sm">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-mustard mb-2">Monthly</div>
                  <div className="text-sm text-gray-300">Rotating Menu</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-mustard mb-2">100%</div>
                  <div className="text-sm text-gray-300">Fresh Ingredients</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-mustard mb-2">Fusion</div>
                  <div className="text-sm text-gray-300">Indian & Scottish</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-mustard mb-2">Walk-in</div>
                  <div className="text-sm text-gray-300">Friendly Service</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
