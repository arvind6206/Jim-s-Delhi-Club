import { Link } from 'react-router-dom'
import galleryData from '../data/gallery.json'

export default function GallerySection() {
  const previewImages = galleryData.images.slice(0, 4)

  return (
    <section className="py-16 md:py-24 bg-[#FAF3E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#201E1B] mb-4">
            Gallery
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A glimpse of our delicious dishes and vibrant atmosphere
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {previewImages.map((image) => (
            <div
              key={image.id}
              className="relative overflow-hidden rounded-xl aspect-square"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/gallery"
            className="inline-flex items-center space-x-2 border-2 border-[#B83A29] text-[#B83A29] px-8 py-3 rounded-full font-semibold hover:bg-[#B83A29] hover:text-[#FAF3E3] transition-all duration-300"
          >
            <span>View Full Gallery</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
