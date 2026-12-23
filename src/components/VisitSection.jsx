import { Link } from 'react-router-dom'
import { MapPin, ArrowRight } from 'lucide-react'
import restaurant from '../data/restaurant.json'

export default function VisitSection() {
  return (
    <section className="py-16 md:py-24 bg-[#201E1B] text-[#FAF3E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Come Hungry
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Visit us at our Dundee location
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-[#FAF3E3]/10 rounded-2xl p-8 backdrop-blur-sm">
            <div className="flex items-start space-x-4 mb-6">
              <MapPin className="text-[#E5AD32] flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="text-xl font-semibold mb-2">Location</h3>
                <p className="text-gray-300">{restaurant.address}</p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">Service</h3>
              <p className="text-gray-300">{restaurant.serviceType}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/visit"
                className="flex-1 inline-flex items-center justify-center space-x-2 bg-[#E5AD32] text-[#201E1B] px-6 py-3 rounded-full font-semibold hover:bg-[#FAF3E3] transition-all duration-300"
              >
                <span>Get Directions</span>
                <ArrowRight size={18} />
              </Link>
              <a
                href={restaurant.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center space-x-2 border-2 border-[#E5AD32] text-[#E5AD32] px-6 py-3 rounded-full font-semibold hover:bg-[#E5AD32] hover:text-[#201E1B] transition-all duration-300"
              >
                <span>Follow on Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
