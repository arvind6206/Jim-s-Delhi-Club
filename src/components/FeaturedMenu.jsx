import { Link } from 'react-router-dom'
import menuData from '../data/menu.json'

export default function FeaturedMenu() {
  const featuredItems = menuData.pastFavourites.slice(0, 3)

  return (
    <section className="py-16 md:py-24 bg-[#FAF3E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#201E1B] mb-4">
            Club Favourites
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our most loved dishes from past menus
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {item.availability === 'unverified' && (
                  <span className="absolute top-4 right-4 bg-[#E5AD32] text-[#201E1B] text-xs font-semibold px-3 py-1 rounded-full">
                    Past Favourite
                  </span>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#201E1B] mb-2">{item.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#41523B] font-medium">{item.category}</span>
                  {item.price ? (
                    <span className="text-lg font-bold text-[#B83A29]">£{item.price}</span>
                  ) : (
                    <span className="text-sm text-gray-400">Price to be verified</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/menu"
            className="inline-flex items-center space-x-2 border-2 border-[#B83A29] text-[#B83A29] px-8 py-3 rounded-full font-semibold hover:bg-[#B83A29] hover:text-[#FAF3E3] transition-all duration-300"
          >
            <span>View Full Menu</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
