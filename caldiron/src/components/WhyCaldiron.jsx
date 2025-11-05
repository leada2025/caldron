import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Bone, Heart, Activity, Shield, Zap, Users } from 'lucide-react'

const WhyCaldiron = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const benefits = [
    {
      icon: Bone,
      title: 'Bone Density',
      description: 'Increases bone mineral density and prevents skeletal deformities'
    },
    {
      icon: Activity,
      title: 'Joint Support',
      description: 'Strengthens bones and supports joint health for better mobility'
    },
    {
      icon: Heart,
      title: 'Immune Health',
      description: 'Promotes overall immune system function and circulation'
    },
    {
      icon: Shield,
      title: 'Fracture Prevention',
      description: 'Helps prevent fractures and muscular or joint damage'
    },
    {
      icon: Zap,
      title: 'Energy Boost',
      description: 'Increases energy levels and reduces fatigue and exhaustion'
    },
    {
      icon: Users,
      title: 'Muscle Function',
      description: 'Supports contraction and relaxation of muscles'
    }
  ]

  const keyIngredients = [
    { name: 'Calcium Carbonate', role: 'Bone Mineralization' },
    { name: 'Zinc Sulphate Monohydrate', role: 'Immune Support' },
    { name: 'Calcitriol', role: 'Calcium Absorption' }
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

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <section id="why-calDiron" className="py-20 bg-primary-dark">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-4xl lg:text-5xl font-bold mb-6 text-white"
            variants={itemVariants}
          >
            Why Choose{' '}
            <span className="text-primary-red">CalDiron™</span>
          </motion.h2>
          
          <motion.p 
            className="text-lg text-white/80 leading-relaxed max-w-4xl mx-auto"
            variants={itemVariants}
          >
            CalDiron Tablet is a comprehensive formulation that supports bone health and helps prevent fractures. 
            It increases bone density and prevents degeneration while strengthening bones and supporting overall skeletal health.
          </motion.p>
        </motion.div>

        {/* Key Benefits Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          variants={containerVariants}
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="premium-card p-6 flex flex-col items-center text-center group cursor-pointer h-full"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="flex-shrink-0 w-16 h-16 bg-red-gradient rounded-lg flex items-center justify-center group-hover:red-glow transition-all duration-300 mb-4"
              >
                <benefit.icon className="w-8 h-8 text-white" />
              </motion.div>
              
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-3 text-white">
                  {benefit.title}
                </h3>
                <p className="text-white/70">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Information */}
       

        {/* Comprehensive Benefits */}
        <motion.div variants={itemVariants} className="mt-16 text-center">
          <div className="premium-card p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-6">Comprehensive Health Benefits</h3>
            <div className="grid md:grid-cols-2 gap-4 text-white/70 text-sm text-left">
              <ul className="space-y-2">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary-red rounded-full mr-3"></div>
                  Contraction and relaxation of muscles
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary-red rounded-full mr-3"></div>
                  Rejuvenation of new cells and tissues
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary-red rounded-full mr-3"></div>
                  Protection of joints and cartilage
                </li>
              </ul>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary-red rounded-full mr-3"></div>
                  Enhancement of bone health
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary-red rounded-full mr-3"></div>
                  Prevention of bone loss
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-primary-red rounded-full mr-3"></div>
                  Management of osteoporosis
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default WhyCaldiron