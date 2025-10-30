import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Figma, 
  Palette, 
  Smartphone,
  Monitor,
  Layers,
  Code,
  Globe,
  Eye,
  Users,
  Star
} from 'lucide-react'

interface Skill {
  name: string
  level: number
  color: string
}

interface SkillCategory {
  title: string
  icon: React.ComponentType<any>
  skills: Skill[]
  color: string
}

const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState(0)

  const skillCategories: SkillCategory[] = [
    {
      title: 'Design Tools',
      icon: Figma,
      color: 'bg-gradient-to-r from-purple-600 to-pink-600',
      skills: [
        { name: 'Figma', level: 95, color: 'bg-gradient-to-r from-purple-500 to-pink-500' },
        { name: 'Adobe XD', level: 90, color: 'bg-gradient-to-r from-pink-500 to-red-500' },
        { name: 'Sketch', level: 85, color: 'bg-gradient-to-r from-orange-500 to-red-500' },
        { name: 'Illustrator', level: 82, color: 'bg-gradient-to-r from-yellow-500 to-orange-500' }
      ]
    },
    {
      title: 'UI/UX Design',
      icon: Palette,
      color: 'bg-gradient-to-r from-blue-600 to-purple-600',
      skills: [
        { name: 'User Research', level: 92, color: 'bg-gradient-to-r from-green-500 to-teal-500' },
        { name: 'Wireframing', level: 94, color: 'bg-gradient-to-r from-teal-500 to-blue-500' },
        { name: 'Prototyping', level: 90, color: 'bg-gradient-to-r from-blue-500 to-indigo-500' },
        { name: 'Visual Design', level: 88, color: 'bg-gradient-to-r from-indigo-500 to-purple-500' },
        { name: 'Design Systems', level: 85, color: 'bg-gradient-to-r from-purple-500 to-pink-500' }
      ]
    },
    {
      title: 'Frontend Development',
      icon: Code,
      color: 'bg-gradient-to-r from-green-600 to-blue-600',
      skills: [
        { name: 'React', level: 95, color: 'bg-gradient-to-r from-cyan-500 to-blue-500' },
        { name: 'TypeScript', level: 90, color: 'bg-gradient-to-r from-blue-500 to-indigo-500' },
        { name: 'HTML/CSS', level: 98, color: 'bg-gradient-to-r from-orange-500 to-red-500' },
        { name: 'Tailwind CSS', level: 95, color: 'bg-gradient-to-r from-teal-500 to-cyan-500' },
        { name: 'JavaScript', level: 94, color: 'bg-gradient-to-r from-yellow-500 to-orange-500' }
      ]
    },
    {
      title: 'Mobile Development',
      icon: Smartphone,
      color: 'bg-gradient-to-r from-pink-600 to-red-600',
      skills: [
        { name: 'React Native', level: 95, color: 'bg-gradient-to-r from-blue-500 to-cyan-500' },
        { name: 'Mobile UI Design', level: 90, color: 'bg-gradient-to-r from-pink-500 to-red-500' },
        { name: 'Cross-platform', level: 92, color: 'bg-gradient-to-r from-green-500 to-blue-500' },
        { name: 'App Store Guidelines', level: 85, color: 'bg-gradient-to-r from-purple-500 to-pink-500' }
      ]
    },
    {
      title: 'User Research',
      icon: Users,
      color: 'bg-gradient-to-r from-indigo-600 to-purple-600',
      skills: [
        { name: 'User Interviews', level: 90, color: 'bg-gradient-to-r from-green-500 to-teal-500' },
        { name: 'Usability Testing', level: 85, color: 'bg-gradient-to-r from-teal-500 to-blue-500' },
        { name: 'Personas', level: 95, color: 'bg-gradient-to-r from-blue-500 to-indigo-500' },
        { name: 'Journey Mapping', level: 90, color: 'bg-gradient-to-r from-indigo-500 to-purple-500' },
        { name: 'A/B Testing', level: 80, color: 'bg-gradient-to-r from-purple-500 to-pink-500' }
      ]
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
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <div className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl lg:text-5xl font-display font-bold gradient-text mb-6">
            Skills & Expertise
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            I specialize in creating intuitive user experiences and bringing designs to life through code. 
            Here's my technical toolkit and design expertise.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Category Navigation */}
          <motion.div 
            className="lg:col-span-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <h3 className="text-2xl font-display font-semibold mb-6 text-gray-800 dark:text-gray-200">
              Skill Categories
            </h3>
            <div className="space-y-3">
              {skillCategories.map((category, index) => {
                const IconComponent = category.icon
                return (
                  <motion.button
                    key={index}
                    variants={itemVariants}
                    onClick={() => setSelectedCategory(index)}
                    className={`w-full p-4 rounded-xl text-left transition-all duration-300 group ${
                      selectedCategory === index
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105'
                        : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg ${
                        selectedCategory === index 
                          ? 'bg-white/20' 
                          : 'bg-gradient-to-r from-purple-600 to-pink-600'
                      }`}>
                        <IconComponent 
                          size={20} 
                          className={selectedCategory === index ? 'text-white' : 'text-white'} 
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold group-hover:text-primary-600 transition-colors">
                          {category.title}
                        </h4>
                        <p className="text-sm opacity-75">
                          {category.skills.length} skills
                        </p>
                      </div>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </motion.div>

          {/* Skills Display */}
          <motion.div 
            className="lg:col-span-8"
            key={selectedCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="card">
              <div className="flex items-center gap-4 mb-8">
                <div className={`p-3 rounded-xl ${skillCategories[selectedCategory].color}`}>
                  {React.createElement(skillCategories[selectedCategory].icon, { 
                    size: 24, 
                    className: 'text-white' 
                  })}
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold text-gray-800 dark:text-gray-200">
                    {skillCategories[selectedCategory].title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Proficiency levels in {skillCategories[selectedCategory].title.toLowerCase()}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {skillCategories[selectedCategory].skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    className="skill-item"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-800 dark:text-gray-200">
                        {skill.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {skill.level}%
                        </span>
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              size={14}
                              className={`${
                                star <= Math.floor(skill.level / 20)
                                  ? 'text-yellow-400 fill-current'
                                  : 'text-gray-300 dark:text-gray-600'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${skill.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ 
                          duration: 1, 
                          delay: index * 0.1,
                          ease: "easeOut"
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Additional Skills Summary */}
        <motion.div 
          className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="card text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Eye className="text-white" size={24} />
            </div>
            <h4 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">
              User-Centered Design
            </h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Focused on creating intuitive and accessible user experiences
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="card text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-teal-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Layers className="text-white" size={24} />
            </div>
            <h4 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">
              Design Systems
            </h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Building scalable and consistent design frameworks
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="card text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-600 to-red-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Monitor className="text-white" size={24} />
            </div>
            <h4 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">
              Responsive Design
            </h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Crafting experiences that work seamlessly across all devices
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="card text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Globe className="text-white" size={24} />
            </div>
            <h4 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">
              Full-Stack Integration
            </h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Bridging design and development for complete solutions
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default Skills