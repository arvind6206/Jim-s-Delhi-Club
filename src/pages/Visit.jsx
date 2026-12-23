import { motion } from 'framer-motion'
import { MapPin, Clock, Camera, ExternalLink } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import restaurant from '../data/restaurant.json'

export default function Visit() {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.address)}`

  return (
    <div className="min-h-screen bg-[#FAF3E3] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <SectionHeading
          title="Visit Us"
          subtitle="Find us in Dundee and come hungry"
          centered
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-start space-x-4">
                <div className="bg-[#E5AD32]/20 p-3 rounded-full">
                  <MapPin className="text-[#E5AD32]" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#201E1B] mb-2">Address</h3>
                  <p className="text-gray-600">{restaurant.address}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-start space-x-4">
                <div className="bg-[#E5AD32]/20 p-3 rounded-full">
                  <Clock className="text-[#E5AD32]" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#201E1B] mb-2">Opening Hours</h3>
                  {restaurant.openingHours.length > 0 ? (
                    <ul className="space-y-1 text-gray-600">
                      {restaurant.openingHours.map((hours, index) => (
                        <li key={index}>{hours}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-gray-600">Opening hours to be verified. Please check our Instagram for the latest information.</p>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-start space-x-4">
                <div className="bg-[#E5AD32]/20 p-3 rounded-full">
                  <Camera className="text-[#E5AD32]" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#201E1B] mb-2">Service Type</h3>
                  <p className="text-gray-600 mb-4">{restaurant.serviceType}</p>
                  <a
                    href={restaurant.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-[#B83A29] hover:text-[#E5AD32] transition-colors font-medium"
                  >
                    <span>Follow on Instagram</span>
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg h-96">
              <iframe
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2284.123456789!2d-2.970000!3d56.460000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTbCsDI3JzM2LjAiTiAywrA1OCczNi4wIlc!5e0!3m2!1sen!2suk!4v1234567890`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Jim's Delhi Club Location"
              />
            </div>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-[#B83A29] text-[#FAF3E3] text-center py-4 rounded-xl font-semibold hover:bg-[#201E1B] transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Get Directions on Google Maps
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-[#41523B] rounded-2xl p-8 text-[#FAF3E3] text-center"
        >
          <h3 className="text-2xl font-bold mb-4">Come Hungry</h3>
          <p className="text-gray-200 mb-6 max-w-2xl mx-auto">
            We're a walk-in only restaurant, so just drop by during our opening hours. No reservations needed—just bring your appetite for delicious Indian-inspired street food.
          </p>
          <a
            href={restaurant.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-[#E5AD32] text-[#201E1B] px-6 py-3 rounded-full font-semibold hover:bg-[#FAF3E3] transition-all duration-300"
          >
            <Camera size={20} />
            <span>Check Instagram for Current Hours</span>
          </a>
        </motion.div>
      </div>
    </div>
  )
}
