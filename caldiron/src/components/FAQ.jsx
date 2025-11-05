import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      question: 'What are the benefits of CalDiron Tablet?',
      answer: 'CalDiron Tablet helps manage calcium deficiency, supports healthy bones and joints, increases bone density, and prevents skeletal deformities. It also promotes overall immune health and aids in tissue repair.'
    },
    {
      question: 'Can I take CalDiron during pregnancy?',
      answer: 'CalDiron should only be taken during pregnancy under medical advice and supervision. Always consult your healthcare provider before taking any supplements during pregnancy or while breastfeeding.'
    },
    {
      question: 'Is it safe to take too much CalDiron ?',
      answer: 'No — overdose can increase calcium and vitamin D levels to dangerous amounts, potentially leading to hypercalcemia. Always follow the recommended dosage and consult your doctor for proper guidance.'
    },
    {
      question: 'What are the common side effects?',
      answer: 'Some individuals may experience mild side effects such as headache, heartburn, stomach discomfort, or indigestion. These are usually temporary. If side effects persist or worsen, consult your healthcare provider.'
    },
    {
      question: 'How long does it take to see results?',
      answer: 'Results may vary based on individual factors and severity of deficiency. Most users report noticeable improvements in bone health within 2-3 months of consistent use as directed by a healthcare professional.'
    },
    {
      question: 'Can children take CalDiron?',
      answer: 'CalDiron is formulated for adults. For pediatric use, consult a pediatrician for appropriate dosage and formulation. Keep all medications out of reach of children.'
    }
  ]

  return (
    <section id="faq" className="py-20 bg-primary-dark">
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
              Frequently Asked{' '}
              <span className="text-primary-red">Questions</span>
            </h2>
            <p className="text-xl text-text-muted">
              Find answers to common questions about CalDiron™
            </p>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="premium-card overflow-hidden group cursor-pointer"
                whileHover={{ borderColor: 'rgba(193, 18, 31, 0.3)' }}
              >
                <motion.button
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="w-full p-6 text-left flex items-center justify-between group"
                  whileHover={{ backgroundColor: 'rgba(193, 18, 31, 0.05)' }}
                >
                  <h3 className="text-lg font-semibold text-white pr-4">
                    {faq.question}
                  </h3>
                  
                  <motion.div
                    animate={{ rotate: openIndex === index ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0 w-8 h-8 bg-primary-red/10 rounded-full flex items-center justify-center group-hover:bg-primary-red/20 transition-colors duration-300"
                  >
                    {openIndex === index ? (
                      <Minus className="w-4 h-4 text-primary-red" />
                    ) : (
                      <Plus className="w-4 h-4 text-primary-red" />
                    )}
                  </motion.div>
                </motion.button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-white/10">
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          className="text-text-muted leading-relaxed"
                        >
                          {faq.answer}
                        </motion.p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Additional Help */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-center mt-12"
          >
           
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default FAQ