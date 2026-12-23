import { Link } from 'react-router-dom'
import { Camera, MapPin, Clock } from 'lucide-react'
import restaurant from '../data/restaurant.json'

export default function Footer() {
  return (
    <footer className="bg-[#201E1B] text-[#FAF3E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-[#E5AD32] mb-4">{restaurant.name}</h3>
            <p className="text-sm text-gray-300 mb-4">{restaurant.tagline}</p>
            <p className="text-sm text-gray-400">{restaurant.description}</p>
          </div>

          <div>
            <h4 className="font-semibold text-[#E5AD32] mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-[#E5AD32] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-gray-300 hover:text-[#E5AD32] transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-[#E5AD32] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-gray-300 hover:text-[#E5AD32] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/visit" className="text-gray-300 hover:text-[#E5AD32] transition-colors">
                  Visit Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#E5AD32] mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <MapPin size={18} className="text-[#E5AD32] mt-1 flex-shrink-0" />
                <span className="text-sm text-gray-300">{restaurant.address}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock size={18} className="text-[#E5AD32] flex-shrink-0" />
                <span className="text-sm text-gray-300">{restaurant.serviceType}</span>
              </div>
              <a
                href={restaurant.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-300 hover:text-[#E5AD32] transition-colors"
              >
                <Camera size={18} />
                <span className="text-sm">Follow on Instagram</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-[#E5AD32] mb-4">Opening Hours</h4>
            {restaurant.openingHours.length > 0 ? (
              <ul className="space-y-2 text-sm text-gray-300">
                {restaurant.openingHours.map((hours, index) => (
                  <li key={index}>{hours}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-400">Hours to be verified</p>
            )}
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} {restaurant.name}. All rights reserved.
          </p>
          <p className="text-xs text-gray-500 mt-2">
            This is an internship concept project for Logout Spells. Not an official website.
          </p>
        </div>
      </div>
    </footer>
  )
}
