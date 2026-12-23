import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import MenuCard from '../components/MenuCard'
import menuData from '../data/menu.json'
import restaurant from '../data/restaurant.json'
import { Camera } from 'lucide-react'

export default function Menu() {
  const { currentMenu, pastFavourites } = menuData

  return (
    <div className="min-h-screen bg-[#FAF3E3] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <SectionHeading
          title="Our Menu"
          subtitle="Discover our rotating selection of Indian-inspired street food"
          centered
        />

        {currentMenu.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <h3 className="text-2xl font-bold text-[#201E1B] mb-6">Current Menu</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentMenu.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </motion.div>
        )}

        {pastFavourites.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-[#201E1B] mb-6">Past Favourites</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pastFavourites.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 bg-[#41523B] rounded-2xl p-8 text-[#FAF3E3] text-center"
        >
          <Camera size={32} className="mx-auto mb-4 text-[#E5AD32]" />
          <h3 className="text-xl font-bold mb-2">Check Instagram for Latest Updates</h3>
          <p className="text-gray-300 mb-6">
            Follow us on Instagram for the most current menu and special offerings
          </p>
          <a
            href={restaurant.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-[#E5AD32] text-[#201E1B] px-6 py-3 rounded-full font-semibold hover:bg-[#FAF3E3] transition-all duration-300"
          >
            <span>Follow @jims_delhi_club</span>
          </a>
        </motion.div>
      </div>
    </div>
  )
}
