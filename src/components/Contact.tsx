import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Linkedin, 
  Github, 
  Twitter,
  Dribbble,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  
  const [formStatus, setFormStatus] = useState<{
    type: 'idle' | 'loading' | 'success' | 'error'
    message: string
  }>({ type: 'idle', message: '' })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormStatus({ type: 'loading', message: 'Sending message...' })
    
    // Simulate form submission
    setTimeout(() => {
      setFormStatus({ 
        type: 'success', 
        message: 'Thank you! Your message has been sent successfully. I\'ll get back to you soon!' 
      })
      setFormData({ name: '', email: '', subject: '', message: '' })
      
      // Reset status after 5 seconds
      setTimeout(() => {
        setFormStatus({ type: 'idle', message: '' })
      }, 5000)
    }, 2000)
  }

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'gpurnachandrashekar@gmail.com',
      href: 'mailto:gpurnachandrashekar@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 8144268322',
      href: 'tel:+918144268322'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Vizianagaram, AP, India',
      href: '#'
    }
  ]

  const socialLinks = [
    {
      icon: Linkedin,
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/giduthuri-purna-chandrashekar',
      color: 'hover:text-blue-600'
    },
    {
      icon: Github,
      name: 'GitHub',
      href: 'https://github.com/gpurnachandrashekar',
      color: 'hover:text-gray-900 dark:hover:text-gray-100'
    },
    {
      icon: Dribbble,
      name: 'Dribbble',
      href: 'https://dribbble.com/gpurnachandrashekar',
      color: 'hover:text-pink-600'
    },
    {
      icon: Twitter,
      name: 'Twitter',
      href: 'https://twitter.com/gpurnachandrashekar',
      color: 'hover:text-blue-400'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section id="contact" className="section bg-white dark:bg-gray-800">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Let's Work Together
        </motion.h2>

        <motion.p
          className="text-center text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          I'm a Google UX certified UI/UX designer actively seeking UI/UX opportunities — internships, junior roles, and freelance UX projects. I combine user research, prototyping, and front-end implementation to deliver polished, accessible product experiences.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h3 
              className="text-2xl font-semibold mb-6 gradient-text"
              variants={itemVariants}
            >
              Send me a message
            </motion.h3>
            
            <motion.form 
              className="space-y-6"
              onSubmit={handleSubmit}
              variants={itemVariants}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
                  placeholder="Project Collaboration"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors resize-vertical"
                  placeholder="Tell me about your project or how we can work together..."
                />
              </div>

              {/* Form Status */}
              {formStatus.type !== 'idle' && (
                <motion.div
                  className={`flex items-center gap-2 p-4 rounded-lg ${
                    formStatus.type === 'success'
                      ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-700'
                      : formStatus.type === 'error'
                      ? 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-700'
                      : 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-700'
                  }`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {formStatus.type === 'success' && <CheckCircle size={20} />}
                  {formStatus.type === 'error' && <AlertCircle size={20} />}
                  {formStatus.type === 'loading' && (
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-current border-t-transparent" />
                  )}
                  <span className="text-sm">{formStatus.message}</span>
                </motion.div>
              )}
              
              <motion.button
                type="submit"
                className="btn btn-primary w-full text-lg py-4"
                disabled={formStatus.type === 'loading'}
                whileHover={{ scale: formStatus.type !== 'loading' ? 1.02 : 1 }}
                whileTap={{ scale: formStatus.type !== 'loading' ? 0.98 : 1 }}
              >
                <Send size={20} />
                {formStatus.type === 'loading' ? 'Sending...' : 'Send Message'}
              </motion.button>
            </motion.form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h3 
              className="text-2xl font-semibold mb-6 gradient-text"
              variants={itemVariants}
            >
              Get in touch
            </motion.h3>
            
            <motion.div className="space-y-6 mb-8" variants={itemVariants}>
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group"
                >
                  <div className="p-3 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl text-white group-hover:scale-110 transition-transform">
                    <info.icon size={20} />
                  </div>
                  <div>
                    <div className="font-medium">{info.label}</div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm">{info.value}</div>
                  </div>
                </a>
              ))}
            </motion.div>

            <motion.div variants={itemVariants}>
              <h4 className="font-semibold mb-4">Follow me</h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 bg-gray-100 dark:bg-gray-800 rounded-xl transition-all ${social.color}`}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    title={social.name}
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>
              
              <div className="mt-6">
                <a
                  href="/resume.pdf"
                  download="Giduthuri_Purna_Resume_UIUX.pdf"
                  className="btn btn-secondary inline-flex items-center gap-2"
                >
                  <Mail size={16} />
                  Download Resume
                </a>
              </div>
            </motion.div>

            {/* Availability Status */}
            <motion.div
              className="card mt-8 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-700"
              variants={itemVariants}
            >
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <div>
                    <div className="font-semibold text-green-700 dark:text-green-300">
                    Open to UI/UX opportunities
                  </div>
                  <div className="text-sm text-green-600 dark:text-green-400">
                    Internships, freelance, and junior roles — available now
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact