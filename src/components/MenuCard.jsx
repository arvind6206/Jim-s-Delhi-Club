export default function MenuCard({ item }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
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
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{item.description}</p>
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
  )
}
