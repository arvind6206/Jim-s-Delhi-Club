import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAF3E3] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-8xl md:text-9xl font-bold text-[#B83A29] mb-4">404</h1>
        <h2 className="text-2xl md:text-3xl font-bold text-[#201E1B] mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Sorry, we couldn't find the page you're looking for. Let's get you back to delicious food.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center space-x-2 bg-[#B83A29] text-[#FAF3E3] px-6 py-3 rounded-full font-semibold hover:bg-[#201E1B] transition-all duration-300"
          >
            <Home size={18} />
            <span>Back to Home</span>
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center space-x-2 border-2 border-[#B83A29] text-[#B83A29] px-6 py-3 rounded-full font-semibold hover:bg-[#B83A29] hover:text-[#FAF3E3] transition-all duration-300"
          >
            <ArrowLeft size={18} />
            <span>Go Back</span>
          </button>
        </div>
      </div>
    </div>
  )
}
