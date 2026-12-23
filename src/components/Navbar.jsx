import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Camera } from 'lucide-react'
import restaurant from '../data/restaurant.json'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Menu', path: '/menu' },
  { name: 'About', path: '/about' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Visit Us', path: '/visit' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-charcoal shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center space-x-2">
            <span className={`text-xl md:text-2xl font-bold ${isScrolled ? 'text-cream' : 'text-charcoal'}`}>
              {restaurant.name}
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative font-medium transition-colors ${
                  location.pathname === link.path
                    ? isScrolled
                      ? 'text-mustard'
                      : 'text-chilli-red'
                    : isScrolled
                    ? 'text-cream hover:text-mustard'
                    : 'text-charcoal hover:text-chilli-red'
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-mustard" />
                )}
              </Link>
            ))}
            <a
              href={restaurant.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={`transition-colors ${
                isScrolled ? 'text-cream hover:text-mustard' : 'text-charcoal hover:text-chilli-red'
              }`}
            >
              <Camera size={24} />
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden ${isScrolled ? 'text-cream' : 'text-charcoal'}`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-charcoal">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-3 py-2 rounded-lg font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'bg-mustard/20 text-mustard'
                    : 'text-cream hover:bg-mustard/10 hover:text-mustard'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a
              href={restaurant.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-3 py-2 text-cream hover:text-mustard"
            >
              <Camera size={20} />
              <span>Follow on Instagram</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
