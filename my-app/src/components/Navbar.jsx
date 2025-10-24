import { useState, useEffect } from 'react'
import { useUser } from '../contexts/UserContext'
import LoginModal from './LoginModal'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  
  const { user, logout } = useUser()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = () => {
    logout()
    setIsMenuOpen(false)
  }

  const handleSignUp = () => {
    alert("Sign up modal would open here")
  }

  // Function to scroll to specific section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const offset = 80 // Adjust this value based on your navbar height
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
    setIsMenuOpen(false) // Close mobile menu after clicking
  }

  const menuItems = [
    { name: 'Menu', id: 'menu' },
    { name: 'Reservation', id: 'reservation' },
    { name: 'About', id: 'about' },
    { name: 'Contact us', id: 'contact' }
  ]

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4'
      }`}>
        <div className="container-custom">
          <div className="flex items-center justify-between">
            {/* Logo with hover effect */}
            <div 
              className="relative font-serif text-2xl font-bold cursor-pointer text-secondary group"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <span className="relative z-10">Favor Haven</span>
              <div className="absolute inset-0 h-full transition-transform duration-300 origin-left transform scale-x-0 rounded-lg bg-primary group-hover:scale-x-100 opacity-20"></div>
            </div>

            {/* Desktop Menu with hover animations */}
            <div className="hidden space-x-8 md:flex">
              {menuItems.map((item) => (
                <button 
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="relative font-medium text-gray-700 transition-all duration-300 hover:text-primary group"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                </button>
              ))}
            </div>

            {/* Contact & Login */}
            <div className="items-center hidden space-x-6 md:flex">
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="font-medium text-gray-700">
                    Welcome, {user.name}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 text-sm font-medium text-gray-700 transition-all duration-300 border border-gray-300 rounded-full hover:bg-gray-50 hover:border-gray-400"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setIsLoginModalOpen(true)}
                    className="px-6 py-2 text-sm font-medium text-white transition-all duration-300 rounded-full bg-primary hover:bg-primary/90 hover:shadow-lg"
                  >
                    Login
                  </button>
                  <button 
                    onClick={handleSignUp}
                    className="px-6 py-2 text-sm font-medium transition-all duration-300 border rounded-full text-primary border-primary hover:bg-primary hover:text-white"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button 
              className="relative flex flex-col items-center justify-center w-8 h-8 md:hidden group"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className={`w-6 h-0.5 bg-gray-600 transition-all duration-300 ${
                isMenuOpen ? 'rotate-45 translate-y-1.5' : ''
              }`}></div>
              <div className={`w-6 h-0.5 bg-gray-600 transition-all duration-300 my-1.5 ${
                isMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}></div>
              <div className={`w-6 h-0.5 bg-gray-600 transition-all duration-300 ${
                isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
              }`}></div>
            </button>
          </div>

          {/* Mobile Menu with slide animation */}
          <div className={`md:hidden overflow-hidden transition-all duration-500 ${
            isMenuOpen ? 'max-h-96 opacity-100 py-4' : 'max-h-0 opacity-0'
          }`}>
            <div className="flex flex-col pt-4 space-y-4 border-t border-gray-200">
              {menuItems.map((item) => (
                <button 
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="px-4 py-2 font-medium text-left text-gray-700 transition-all duration-300 transform rounded-lg hover:text-primary hover:bg-primary/10 hover:translate-x-2"
                >
                  {item.name}
                </button>
              ))}
              
              {/* Mobile Authentication Section */}
              <div className="pt-4 mt-4 border-t border-gray-200">
                {user ? (
                  <div className="space-y-3">
                    <div className="px-4 py-2 text-sm text-gray-600">
                      Welcome, {user.name}
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full px-4 py-2 text-sm font-medium text-center text-gray-700 transition-all duration-300 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        setIsLoginModalOpen(true)
                        setIsMenuOpen(false)
                      }}
                      className="w-full px-4 py-2 text-sm font-medium text-center text-white transition-all duration-300 rounded-lg bg-primary hover:bg-primary/90"
                    >
                      Login
                    </button>
                    <button 
                      onClick={() => {
                        handleSignUp()
                        setIsMenuOpen(false)
                      }}
                      className="w-full px-4 py-2 text-sm font-medium text-center transition-all duration-300 border rounded-lg text-primary border-primary hover:bg-primary hover:text-white"
                    >
                      Sign Up
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </>
  )
}

export default Navbar