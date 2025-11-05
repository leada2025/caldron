import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, AlertTriangle, Shield, Baby, Thermometer } from 'lucide-react'

const SafetyInfo = () => {
  const [openIndex, setOpenIndex] = useState(0)

  const safetyItems = [
    {
      icon: Baby,
      title: 'Child Safety',
      content: 'Keep out of reach of children. In case of accidental ingestion, seek immediate medical attention.',
      severity: 'high'
    },
    {
      icon: Thermometer,
      title: 'Storage Instructions',
      content: 'Store in a cool, dry place away from direct sunlight and moisture. Keep container tightly closed.',
      severity: 'medium'
    },
    {
      icon: AlertTriangle,
      title: 'Overdose Warning',
      content: 'Avoid overdose — can lead to stomach discomfort, high calcium levels, or elevated vitamin D levels. Contact poison control if overdose is suspected.',
      severity: 'high'
    },
    {
      icon: Shield,
      title: 'Pregnancy & Nursing',
      content: 'Consult your doctor before taking during pregnancy or while breastfeeding. Do not self-medicate.',
      severity: 'medium'
    }
  ]

  const sideEffects = [
    'Mild headache',
    'Heartburn or indigestion',
    'Stomach discomfort',
    'Nausea in rare cases'
  ]

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-red-400 border-red-400/20'
      case 'medium': return 'text-yellow-400 border-yellow-400/20'
      default: return 'text-blue-400 border-blue-400/20'
    }
  }

  return (
    <section className="py-20 bg-gradient-to-b from-primary-card to-primary-dark">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Safety <span className="text-primary-red">Information</span>
            </h2>
            <p className="text-xl text-text-muted">
              Important guidelines for safe and effective use
            </p>
          </div>

          {/* Accordion */}
          <div className="space-y-4 mb-12">
            {safetyItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="premium-card overflow-hidden"
              >
                <motion.button
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="w-full p-6 text-left flex items-center justify-between group"
                  whileHover={{ backgroundColor: 'rgba(193, 18, 31, 0.05)' }}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-lg border ${getSeverityColor(item.severity)}`}>
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-text-muted group-hover:text-primary-red"
                  >
                    <ChevronDown className="w-6 h-6" />
                  </motion.div>
                </motion.button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-white/10">
                        <p className="text-text-muted leading-relaxed">
                          {item.content}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Side Effects */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="premium-card p-8"
          >
            <h3 className="text-2xl font-semibold mb-6 text-white flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-yellow-400" />
              Possible Side Effects
            </h3>
            
            <p className="text-text-muted mb-6">
              While generally well-tolerated, some individuals may experience:
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              {sideEffects.map((effect, index) => (
                <motion.div
                  key={effect}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-center space-x-3 text-text-muted"
                >
                  <div className="w-2 h-2 bg-primary-red rounded-full"></div>
                  <span>{effect}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-6 p-4 bg-primary-red/10 border border-primary-red/20 rounded-lg"
            >
              <p className="text-sm text-text-muted text-center">
                <strong>Note:</strong> If you experience severe or persistent side effects, 
                discontinue use and consult your healthcare provider immediately.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default SafetyInfo