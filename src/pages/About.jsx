import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import restaurant from '../data/restaurant.json'

export default function About() {
  return (
    <div className="min-h-screen bg-[#FAF3E3] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <SectionHeading
          title="About Us"
          subtitle="The story behind Jim's Delhi Club"
          centered
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl p-8 md:p-12 shadow-lg mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-[#201E1B] mb-6">Our Story</h2>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            {restaurant.story}
          </p>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            Founded by James Ferrie, Jim's Delhi Club was born from a passion for bringing the authentic flavours of Indian street food to Dundee. Our concept is simple yet unique: a monthly rotating menu that keeps our offerings fresh and exciting, giving customers a reason to return regularly to discover new dishes.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            We believe in the power of food to bring people together. Our fusion approach combines traditional Indian cooking techniques with locally sourced Scottish ingredients, creating dishes that are both familiar and novel.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
        >
          <div className="bg-[#41523B] rounded-2xl p-8 text-[#FAF3E3]">
            <h3 className="text-xl font-bold text-[#E5AD32] mb-4">Our Philosophy</h3>
            <p className="text-gray-200 leading-relaxed">
              Food should be an adventure. We draw inspiration from the vibrant street food culture of Delhi—where every corner offers something new and exciting—and adapt it for the Dundee palate. Our monthly menu rotations ensure that every visit brings a fresh experience.
            </p>
          </div>
          <div className="bg-[#B83A29] rounded-2xl p-8 text-[#FAF3E3]">
            <h3 className="text-xl font-bold text-[#E5AD32] mb-4">Fusion Cuisine</h3>
            <p className="text-gray-200 leading-relaxed">
              Indian flavours meet Scottish hospitality. We use traditional Indian spices and cooking methods while incorporating fresh, local Scottish produce. The result is a unique fusion that celebrates both cultures.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-[#201E1B] rounded-2xl p-8 md:p-12 text-[#FAF3E3]"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-[#E5AD32] mb-6">The Monthly Menu Concept</h2>
          <p className="text-lg text-gray-300 mb-6 leading-relaxed">
            Unlike traditional restaurants with fixed menus, Jim's Delhi Club embraces change. Our menu rotates monthly, allowing us to:
          </p>
          <ul className="space-y-4 text-gray-300">
            <li className="flex items-start">
              <span className="text-[#E5AD32] mr-3">•</span>
              <span>Experiment with seasonal ingredients and flavours</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#E5AD32] mr-3">•</span>
              <span>Keep our culinary offerings fresh and exciting</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#E5AD32] mr-3">•</span>
              <span>Reduce food waste by adapting to availability</span>
            </li>
            <li className="flex items-start">
              <span className="text-[#E5AD32] mr-3">•</span>
              <span>Give regular customers something new to look forward to</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  )
}
