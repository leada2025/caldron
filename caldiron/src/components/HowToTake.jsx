import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { CheckCircle, AlertTriangle, UserCheck, Clock } from 'lucide-react'

const HowToTake = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const steps = [
    {
      icon: UserCheck,
      title: 'Consult Your Doctor',
      description: 'Always use as directed by your healthcare professional for proper dosage and timing.',
      color: 'text-green-400'
    },
    {
      icon: Clock,
      title: 'Follow Schedule',
      description: 'Take regularly as prescribed, typically with meals for better absorption.',
      color: 'text-blue-400'
    },
    {
      icon: AlertTriangle,
      title: 'Avoid Overdose',
      description: 'Do not exceed recommended dosage to prevent adverse effects.',
      color: 'text-yellow-400'
    },
    {
      icon: CheckCircle,
      title: 'Monitor Progress',
      description: 'Regular check-ups help track improvement and adjust treatment if needed.',
      color: 'text-primary-red'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="how-to-take" className="py-20 bg-primary-dark">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <motion.div
            variants={itemVariants}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              How to Take{' '}
              <span className="text-primary-red">CalDiron™</span>
            </h2>
            <p className="text-xl text-text-muted">
              Follow these guidelines for optimal results and safety
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-red via-primary-red/50 to-transparent"></div>

            {/* Steps */}
            <div className="space-y-12">
              {steps.map((step, index) => (
                <motion.div
                  key={step.title}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="relative flex items-start space-x-6 group cursor-pointer"
                >
                  {/* Step Number/Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="relative z-10 flex-shrink-0 w-16 h-16 bg-primary-card rounded-full flex items-center justify-center border-2 border-primary-red/30 group-hover:border-primary-red group-hover:red-glow transition-all duration-300"
                  >
                    <step.icon className={`w-8 h-8 ${step.color}`} />
                    <div className="absolute -inset-2 bg-primary-red/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </motion.div>

                  {/* Content */}
                  <motion.div 
                    className="flex-1 premium-card p-6"
                    whileHover={{ borderColor: 'rgba(193, 18, 31, 0.3)' }}
                  >
                    <h3 className="text-2xl font-semibold mb-3 text-white">
                      {step.title}
                    </h3>
                    <p className="text-text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>

                  {/* Connector Dot */}
                  <div className="absolute left-8 top-8 w-3 h-3 bg-primary-red rounded-full transform -translate-x-1.5"></div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Important Notice */}
          <motion.div
            variants={itemVariants}
            className="mt-16 p-6 border border-yellow-600/30 bg-yellow-600/10 rounded-xl"
          >
            <div className="flex items-start space-x-4">
              <AlertTriangle className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-lg font-semibold text-yellow-400 mb-2">
                  Important Safety Notice
                </h4>
                <p className="text-text-muted">
                  Individual dosage may vary based on medical condition, age, and other factors. 
                  Always follow your healthcare provider's specific instructions and never self-medicate.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default HowToTake