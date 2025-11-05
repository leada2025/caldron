import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-scroll'
import { Bone, Pill, Shield, Star, Phone, User, ChevronDown } from 'lucide-react'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      
      // Update active section based on scroll position
      const sections = ['hero', 'why-calDiron', 'ingredients', 'how-to-take', 'faq', 'contact']
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Why CalDiron', to: 'why-calDiron', icon: Shield },
    { name: 'Ingredients', to: 'ingredients', icon: Star },
    { name: 'How to Take', to: 'how-to-take', icon: Pill },
    { name: 'FAQ', to: 'faq', icon: User },
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass-effect py-3 shadow-2xl' : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center">
            {/* Enhanced Logo */}
            <motion.div 
              className="flex items-center space-x-3 group cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div 
                className="relative"
                whileHover={{ rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Main Logo Container */}
                <div className="w-12 h-12 bg-red-gradient rounded-2xl flex items-center justify-center shadow-premium relative overflow-hidden">
                  {/* Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                  
                  {/* Bone Icon */}
                  <motion.div
                    animate={{ rotate: [0, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                   <img className='h-22 w-22 ' src="/Nvron.webp" alt="" />
                  </motion.div>
                </div>
              </motion.div>

              {/* Brand Text */}
              <div className="flex flex-col">
                <motion.span 
                  className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
                >
                 CalDiron™
                </motion.span>
                <motion.span 
                  className="text-xs text-primary-red font-semibold tracking-wider"
                >
                  BONE HEALTH™
                </motion.span>
              </div>
            </motion.div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.to
                return (
                  <Link
                    key={item.name}
                    to={item.to}
                    spy={true}
                    smooth={true}
                    offset={-80}
                    duration={500}
                    onSetActive={() => setActiveSection(item.to)}
                    className="relative group cursor-pointer"
                  >
                    <motion.div
                      className={`flex items-center space-x-2 px-4 py-3 rounded-xl transition-all duration-300 ${
                        isActive 
                          ? 'bg-primary-red/20 text-white shadow-premium' 
                          : 'text-text-light hover:bg-primary-red/10 hover:text-white'
                      }`}
                      whileHover={{ y: -2 }}
                    >
                      <item.icon className={`w-4 h-4 transition-colors ${
                        isActive ? 'text-primary-red' : 'text-primary-red group-hover:text-primary-red'
                      }`} />
                      <span className="font-medium transition-colors duration-200">
                        {item.name}
                      </span>
                      {isActive && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-2 h-2 bg-primary-red rounded-full"
                        />
                      )}
                    </motion.div>
                  </Link>
                )
              })}
              
              {/* Desktop Contact Button */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="ml-2"
              >
                <Link
                  to="contact"
                  smooth={true}
                  duration={800}
                  className="flex items-center space-x-2 bg-gradient-to-r from-red-800 to-gray-800 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transition-all duration-500 cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>Contact Us</span>
                </Link>
              </motion.div>
            </div>

            {/* Mobile menu button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-3 rounded-xl bg-primary-card/50 backdrop-blur-sm border border-white/10 relative"
            >
              <div className={`w-6 h-0.5 bg-text-light mb-1.5 transition-all duration-300 ${
                isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}></div>
              <div className={`w-6 h-0.5 bg-text-light mb-1.5 transition-all duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : ''
              }`}></div>
              <div className={`w-6 h-0.5 bg-text-light transition-all duration-300 ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}></div>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            
            {/* Menu Content */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="fixed top-20 left-4 right-4 z-50 glass-effect rounded-2xl shadow-2xl border border-white/10 lg:hidden"
            >
              <div className="p-6 space-y-2">
                {navItems.map((item, index) => {
                  const isActive = activeSection === item.to
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        to={item.to}
                        spy={true}
                        smooth={true}
                        offset={-80}
                        duration={500}
                        onSetActive={() => setActiveSection(item.to)}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center space-x-3 p-4 rounded-xl transition-all duration-200 group ${
                          isActive 
                            ? 'bg-primary-red/20 text-white' 
                            : 'hover:bg-primary-red/10'
                        }`}
                      >
                        <item.icon className={`w-5 h-5 transition-colors ${
                          isActive ? 'text-primary-red' : 'text-primary-red group-hover:text-primary-red'
                        }`} />
                        <span className={`font-medium flex-1 ${
                          isActive ? 'text-white' : 'text-text-light group-hover:text-white'
                        }`}>
                          {item.name}
                        </span>
                        {isActive && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-2 h-2 bg-primary-red rounded-full"
                          />
                        )}
                        <ChevronDown className={`w-4 h-4 text-text-muted transform rotate-270 ${
                          isActive ? 'text-primary-red' : ''
                        }`} />
                      </Link>
                    </motion.div>
                  )
                })}
                
                {/* Mobile Contact Button */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navItems.length * 0.1 }}
                >
                  <Link
                    to="contact"
                    smooth={true}
                    duration={800}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-center space-x-3 bg-gradient-to-r from-red-800 to-gray-800 text-white p-4 rounded-2xl font-semibold shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transition-all duration-500 cursor-pointer mt-4"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Contact Us</span>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar