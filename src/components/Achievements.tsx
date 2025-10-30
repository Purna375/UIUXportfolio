import React from 'react'
import { motion } from 'framer-motion'
import { Award, Star, TrendingUp, Users, Quote } from 'lucide-react'

const Achievements: React.FC = () => {
  const achievements = [
    {
      icon: Star,
      title: 'Google UX Design Professional Certificate',
      description: 'Completed comprehensive UX design program covering user research, prototyping, and design systems',
      year: '2025',
      color: 'from-blue-500 to-indigo-500'
    },
    {
      icon: Award,
      title: 'National Cadet Corps Leadership',
      description: 'Demonstrated leadership skills and discipline through NCC training program',
      year: '2024',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: TrendingUp,
      title: 'Academic Excellence',
      description: 'Maintaining strong academic performance in Computer Science Engineering',
      year: '2023-2026',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Users,
      title: 'Project Innovation',
      description: 'Developed Kisan Mitra AI - Agricultural assistance app combining UX design with AI technology',
      year: '2025',
      color: 'from-yellow-500 to-orange-500'
    }
  ]

  const testimonials = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Professor',
      company: 'Satya Institute of Technology',
      content: 'Giduthuri consistently demonstrates exceptional problem-solving abilities and innovative thinking. His work on Kisan Mitra AI showcases his ability to combine technical skills with user-centered design principles.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Priya Sharma',
      role: 'UX Design Mentor',
      company: 'Google UX Certificate Program',
      content: 'During the Google UX certification, Giduthuri showed remarkable dedication to understanding user needs. His case studies demonstrate strong research skills and creative problem-solving approaches.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b789?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Captain Arjun Singh',
      role: 'NCC Training Officer',
      company: 'National Cadet Corps',
      content: 'Giduthuri\'s leadership qualities and disciplined approach during NCC training were exemplary. His ability to work under pressure and lead teams will serve him well in his professional career.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    }
  ]

  const metrics = [
    {
      value: '50+',
      label: 'Projects completed including all categories',
      description: 'Academic and personal projects'
    },
    {
      value: '100%',
      label: 'Google UX certified',
      description: 'Professional certificate completion'
    },
    {
      value: '5+',
      label: 'Technical skills',
      description: 'React, React Native, Full-Stack'
    },
    {
      value: '2026',
      label: 'CS graduation',
      description: 'Bachelor of Technology'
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
    <section id="achievements" className="section bg-white dark:bg-gray-800">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Achievements & Impact
        </motion.h2>

        {/* Metrics */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {metrics.map((metric) => (
            <motion.div
              key={metric.label}
              className="card text-center group"
              variants={itemVariants}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-3xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform">
                {metric.value}
              </div>
              <div className="font-semibold mb-1">{metric.label}</div>
              <div className="text-sm text-gray-500">{metric.description}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Awards & Recognition */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl md:text-3xl font-semibold text-center mb-8 gradient-text">
            Awards & Recognition
          </h3>
          
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {achievements.map((achievement) => (
              <motion.div
                key={achievement.title}
                className="card group"
                variants={itemVariants}
                whileHover={{ y: -4 }}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${achievement.color} text-white group-hover:scale-110 transition-transform`}>
                    <achievement.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{achievement.title}</h4>
                      <span className="text-sm text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                        {achievement.year}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl md:text-3xl font-semibold text-center mb-8 gradient-text">
            What People Say
          </h3>
          
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.name}
                className="card group relative"
                variants={itemVariants}
                whileHover={{ y: -4 }}
              >
                <div className="absolute top-4 right-4 text-purple-200 dark:text-purple-800">
                  <Quote size={20} />
                </div>
                
                <div className="mb-4">
                  <p className="text-gray-600 dark:text-gray-300 italic text-sm leading-relaxed">
                    "{testimonial.content}"
                  </p>
                </div>
                
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-sm">{testimonial.name}</div>
                    <div className="text-xs text-gray-500">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Achievements