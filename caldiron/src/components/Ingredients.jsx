import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Ingredients = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const ingredients = [
    {
      name: 'Calcium Carbonate',
      description: 'Supports bone mineralization and density',
      properties: ['Bone Strength', 'Mineralization', 'Density Support']
    },
    {
      name: 'Zinc Sulphate Monohydrate',
      description: 'Boosts immunity and aids tissue repair',
      properties: ['Immune Support', 'Tissue Repair', 'Cellular Health']
    },
    {
      name: 'Calcitriol',
      description: 'Enhances calcium absorption and bone metabolism',
      properties: ['Calcium Absorption', 'Bone Metabolism', 'Vitamin D Activity']
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="ingredients"  className="py-20 bg-gradient-to-b from-primary-dark to-primary-card">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-4xl lg:text-5xl font-bold mb-4"
            variants={containerVariants}
          >
            Scientific <span className="text-primary-red">Formulation</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-text-muted max-w-2xl mx-auto"
            variants={containerVariants}
          >
            Premium ingredients working in synergy to support optimal bone health and overall wellness.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {ingredients.map((ingredient, index) => (
            <motion.div
              key={ingredient.name}
              variants={cardVariants}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="premium-card p-8 group cursor-pointer relative overflow-hidden"
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-red-gradient opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
              
              {/* Card Content */}
              <div className="relative z-10">
                {/* Ingredient Icon/Number */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-16 h-16 bg-red-gradient rounded-2xl flex items-center justify-center mb-6 red-glow group-hover:shadow-premium-hover transition-all duration-300"
                >
                  <span className="text-white font-bold text-xl">
                    {index + 1}
                  </span>
                </motion.div>

                {/* Ingredient Name */}
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary-red transition-colors duration-300">
                  {ingredient.name}
                </h3>

                {/* Description */}
                <p className="text-text-muted mb-6 leading-relaxed">
                  {ingredient.description}
                </p>

                {/* Properties */}
                <div className="space-y-2">
                  {ingredient.properties.map((property) => (
                    <motion.div
                      key={property}
                      whileHover={{ x: 5 }}
                      className="flex items-center space-x-2 text-sm text-text-muted"
                    >
                      <div className="w-1.5 h-1.5 bg-primary-red rounded-full"></div>
                      <span>{property}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Border Glow on Hover */}
              <div className="absolute inset-0 rounded-xl border border-transparent group-hover:border-primary-red/30 transition-all duration-300"></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-16"
        >
          <div className="premium-card p-8 max-w-2xl mx-auto">
            <h4 className="text-2xl font-semibold mb-4 text-white">
              Synergistic Formula
            </h4>
            <p className="text-text-muted leading-relaxed">
              Each ingredient in CalDiron™ is carefully selected to work together, enhancing 
              bioavailability and effectiveness for comprehensive bone health support.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Ingredients