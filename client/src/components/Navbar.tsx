import { useState } from 'react'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <img 
              src="/yegna logo.png" 
              alt="Yegna Tena Logo" 
              className="h-12 w-auto"
            />
            <span className="ml-3 text-2xl font-bold text-gray-800">
              Yegna Tena
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <a href="#home" className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors">
              Home
            </a>
            <a href="#services" className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors">
              Services
            </a>
            <a href="#doctors" className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors">
              Find Doctors
            </a>
            <a href="#about" className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors">
              About
            </a>
            <a href="#contact" className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors">
              Contact
            </a>
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
              Sign In
            </button>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium transition-colors">
              Get Started
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-green-600 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
            <a href="#home" className="block px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50 rounded-md">
              Home
            </a>
            <a href="#services" className="block px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50 rounded-md">
              Services
            </a>
            <a href="#doctors" className="block px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50 rounded-md">
              Find Doctors
            </a>
            <a href="#about" className="block px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50 rounded-md">
              About
            </a>
            <a href="#contact" className="block px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-gray-50 rounded-md">
              Contact
            </a>
            <div className="px-3 py-2 space-y-2">
              <button className="w-full bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                Sign In
              </button>
              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
