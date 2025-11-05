import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { ArrowRight, Shield, Activity, Heart, Atom } from 'lucide-react'

const Hero = () => {
  const ingredients = [
    { name: 'Calcium Carbonate', formula: 'CaCO₃', role: 'Bone Mineralization' },
    { name: 'Zinc Sulphate Monohydrate', formula: 'ZnSO₄·H₂O', role: 'Immune Support' },
    { name: 'Calcitriol', formula: 'C₂₇H₄₄O₃', role: 'Calcium Absorption' }
  ]

  return (
    <section id="hero" className="min-h-screen bg-dark-gradient relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src="/bb.jpg" alt="" className="w-full h-full object-cover" />
        
        {/* Overlay gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/90 via-primary-dark/70 to-transparent"></div>
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-red/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-red/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 pt-20 sm:pt-32 pb-12 sm:pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Left Content - Medicine Names & Molecular Structure */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            {/* Molecular Structure Visualization */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mb-6 sm:mb-8 relative"
            >
              <div className="premium-card p-4 sm:p-6 bg-primary-card/50 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl">
                <div className="flex items-center justify-center lg:justify-start mb-4">
                  <Atom className="w-6 h-6 sm:w-8 sm:h-8 text-white mr-2 sm:mr-3" />
                  <h3 className="text-xl sm:text-2xl font-bold text-white">Molecular Structure</h3>
                </div>
                
                {/* Molecular Diagram */}
                <div className="relative h-40 sm:h-48 bg-primary-dark/50 rounded-lg sm:rounded-xl border border-white/5 p-4 mb-4 sm:mb-6">
                  {/* Abstract Molecular Structure */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    {/* Central Atom */}
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-red rounded-full flex items-center justify-center shadow-lg"
                    >
                      <span className="text-white font-bold text-xs sm:text-sm">Ca</span>
                    </motion.div>
                    
                    {/* Orbiting Atoms */}
                    {[
                      { element: 'C', angle: 0, distance: 60 },
                      { element: 'O', angle: 120, distance: 60 },
                      { element: 'O', angle: 240, distance: 60 },
                      { element: 'Zn', angle: 60, distance: 90 },
                      { element: 'S', angle: 180, distance: 90 },
                      { element: 'O', angle: 300, distance: 90 }
                    ].map((atom, index) => (
                      <motion.div
                        key={index}
                        className="absolute w-6 h-6 sm:w-8 sm:h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white"
                        animate={{
                          x: Math.cos(atom.angle * Math.PI / 180) * atom.distance,
                          y: Math.sin(atom.angle * Math.PI / 180) * atom.distance,
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          delay: index * 0.2,
                          ease: "easeInOut"
                        }}
                      >
                        {atom.element}
                      </motion.div>
                    ))}
                    
                    {/* Bond Lines */}
                    <svg className="absolute inset-0 w-full h-full">
                      {[...Array(6)].map((_, i) => (
                        <motion.line
                          key={i}
                          x1="50%"
                          y1="50%"
                          x2={`${50 + Math.cos(i * 60 * Math.PI / 180) * 30}%`}
                          y2={`${50 + Math.sin(i * 60 * Math.PI / 180) * 30}%`}
                          stroke="rgba(193, 18, 31, 0.5)"
                          strokeWidth="2"
                          strokeDasharray="4 4"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 2, delay: i * 0.1 }}
                        />
                      ))}
                    </svg>
                  </div>
                </div>

                {/* Ingredients List */}
                <div className="space-y-2 sm:space-y-3">
                  {ingredients.map((ingredient, index) => (
                    <motion.div
                      key={ingredient.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="flex items-center justify-between p-2 sm:p-3 bg-primary-dark/30 rounded-lg border border-white/5 hover:border-primary-red/30 transition-all duration-300 group"
                    >
                      <div className="flex-1">
                        <h4 className="text-white font-semibold text-sm group-hover:text-primary-red transition-colors">
                          {ingredient.name}
                        </h4>
                        <p className="text-white/80 text-xs">{ingredient.role}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-primary-red font-mono text-sm font-bold">
                          {ingredient.formula}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Feature Icons */}
            <motion.div
              className="flex justify-center lg:justify-start gap-4 sm:gap-6 mt-6 sm:mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              {[
                { icon: Shield, text: 'Bone Protection' },
                { icon: Activity, text: 'Enhanced Density' },
                { icon: Heart, text: 'Overall Health' }
              ].map((item, index) => (
                <motion.div
                  key={item.text}
                  className="flex flex-col items-center gap-1 sm:gap-2 text-white/80 group cursor-pointer"
                  whileHover={{ scale: 1.05, color: '#ffffff' }}
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-card rounded-lg sm:rounded-xl flex items-center justify-center group-hover:bg-primary-red/10 transition-all duration-300">
                    <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:text-primary-red transition-colors" />
                  </div>
                  <span className="text-xs font-medium text-center text-white">{item.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Main Headline & CTA */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-center lg:text-right order-1 lg:order-2 mb-8 lg:mb-0"
          >
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <span className="text-white">
                Rebuild
              </span>
              <br />
              <span className="text-red-800">Strength.</span>
              <br />
              <span className="text-white">
                Protect Every Bone.
              </span>
            </motion.h1>

            <motion.p
              className="text-lg sm:text-xl text-white mb-6 sm:mb-8 leading-relaxed lg:ml-8 xl:ml-12 px-4 sm:px-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              CalDiron™ — scientifically formulated to enhance bone density, prevent fractures, and improve overall bone health.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-end px-4 sm:px-0"
            >
              <Link to="why-calDiron" spy={true} smooth={true} offset={-80} duration={500}>
            
              </Link>
              
              <Link to="contact" spy={true} smooth={true} offset={-80} duration={500}>
                
              </Link>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              className="flex justify-center lg:justify-end gap-4 sm:gap-6 mt-8 sm:mt-12 px-4 sm:px-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              {[
                { label: 'Doctor', value: 'Recommended' },
                { label: 'Clinically', value: 'Tested' },
                { label: 'GMP', value: 'Certified' }
              ].map((badge, index) => (
                <motion.div
                  key={badge.label}
                  className="text-center"
                  whileHover={{ y: -5 }}
                >
                  <div className="text-white font-bold text-base sm:text-lg">{badge.label}</div>
                  <div className="text-white text-sm font-semibold">{badge.value}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator for Mobile */}
      <motion.div
        className="lg:hidden absolute bottom-4 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-white rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero