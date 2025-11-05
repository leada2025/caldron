import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-primary-dark to-black">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Get in <span className="text-primary-red">Touch</span>
            </h2>
            <p className="text-xl text-text-muted max-w-2xl mx-auto">
              Have questions about Caldiron™? Our medical support team is here to help.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-white">
                  Contact Information
                </h3>
                <p className="text-text-muted mb-8">
                  Reach out to us for product inquiries, medical information, 
                  or professional collaboration opportunities.
                </p>
              </div>

              {/* Contact Methods */}
              <div className="space-y-6">
                {[
                  {
                    icon: Mail,
                    title: 'Email Us',
                    info: 'medical@caldiron.com',
                    description: 'Send us an email anytime'
                  },
                  {
                    icon: Phone,
                    title: 'Call Us',
                    info: '+1 (555) 123-HEALTH',
                    description: 'Mon-Fri from 9am to 6pm'
                  },
                  {
                    icon: MapPin,
                    title: 'Corporate Office',
                    info: '123 Healthcare Ave, Medical District',
                    description: 'New York, NY 10001'
                  }
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    whileHover={{ x: 10 }}
                    className="flex items-start space-x-4 group cursor-pointer"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-red-gradient rounded-lg flex items-center justify-center group-hover:red-glow transition-all duration-300">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">
                        {item.title}
                      </h4>
                      <p className="text-primary-red font-medium mb-1">
                        {item.info}
                      </p>
                      <p className="text-text-muted text-sm">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">
                  Follow Us
                </h4>
                <div className="flex space-x-4">
                  {[Facebook, Twitter, Instagram].map((Icon, index) => (
                    <motion.a
                      key={index}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      href="#"
                      className="w-10 h-10 bg-primary-card rounded-lg flex items-center justify-center text-text-muted hover:text-primary-red hover:bg-primary-red/10 transition-all duration-300"
                    >
                      <Icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <form onSubmit={handleSubmit} className="premium-card p-8 space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-text-light mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-primary-dark border border-white/10 rounded-lg text-white placeholder-text-muted focus:border-primary-red focus:ring-1 focus:ring-primary-red transition-all duration-300"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-text-light mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-primary-dark border border-white/10 rounded-lg text-white placeholder-text-muted focus:border-primary-red focus:ring-1 focus:ring-primary-red transition-all duration-300"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text-light mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 bg-primary-dark border border-white/10 rounded-lg text-white placeholder-text-muted focus:border-primary-red focus:ring-1 focus:ring-primary-red transition-all duration-300 resize-none"
                    placeholder="Tell us about your inquiry..."
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-red-gradient text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-premium hover:shadow-premium-hover transition-all duration-300 group"
                >
                  Send Message
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                </motion.button>
              </form>
            </motion.div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 pt-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-text-muted">
                © 2025 Caldiron™ | Strength for Life
              </p>
            </div>
            
            <div className="flex space-x-6">
              {['Terms', 'Privacy', 'Support'].map((item) => (
                <motion.a
                  key={item}
                  href="#"
                  whileHover={{ scale: 1.05, color: '#c1121f' }}
                  className="text-text-muted hover:text-primary-red transition-colors duration-200"
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.footer>
      </div>
    </section>
  )
}

export default Contact