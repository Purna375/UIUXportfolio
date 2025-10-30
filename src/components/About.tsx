import React from "react";
import { motion } from "framer-motion";
import { Heart, BookOpen, Users, Code, Lightbulb } from "lucide-react";

const About: React.FC = () => {
  const stats = [
    { number: "5+", label: "FreeLance Project Experience" },
    { number: "25+", label: "Projects Completed (UX Designing + Frontend)" },
    { number: "15+", label: "Happy Clients" },
    { number: "100%", label: "Client Satisfaction" },
  ];

  const interests = [
    { icon: BookOpen, text: "Story Writing" },
    { icon: Users, text: "NCC Activities" },
    { icon: Code, text: "Open Source" },
    { icon: Lightbulb, text: "Innovation" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl lg:text-5xl font-display font-bold gradient-text mb-6">
            About Me
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            I'm a UI/UX Designer who blends user research, interaction design,
            and frontend implementation to deliver product experiences that
            solve real user problems. I focus on research-driven design, rapid
            prototyping, accessibility, and scalable design systems.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Profile Image */}
          <motion.div
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl transform rotate-6"></div>
              <img
                src="/mine.png"
                alt="Profile"
                className="relative w-full h-96 object-cover rounded-2xl shadow-lg transform -rotate-3 hover:rotate-0 transition-transform duration-300"
                style={{ objectPosition: "center 25%" }}
              />
            </div>
          </motion.div>

          {/* About Text */}
          <motion.div
            className="order-1 lg:order-2 space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-3xl font-display font-bold mb-4 text-gray-800 dark:text-gray-200">
                Hello! I'm a Designer & Developer
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                I'm passionate about creating digital experiences that not only
                look great but also solve real problems. With a background in
                both design and development, I bridge the gap between beautiful
                interfaces and functional code.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                I specialize in user-centered design, following Google UX Design
                principles, and have experience building applications using
                React, React Native, and modern web technologies. My goal is to
                create products that users love and businesses succeed with.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="pt-4">
              <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200">
                UX Process & Deliverables
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "User Research",
                  "Personas & Journeys",
                  "Wireframes",
                  "Prototypes",
                  "Usability Testing",
                  "Design Systems",
                  "Accessibility",
                ].map((item, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300 text-sm font-medium rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="card text-center"
            >
              <div className="text-3xl lg:text-4xl font-display font-bold gradient-text mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 dark:text-gray-300 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* What I Do */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-3xl font-display font-bold text-center mb-12 text-gray-800 dark:text-gray-200">
            What I Do
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              className="card group hover:shadow-xl transition-all duration-300"
              whileHover={{ y: -8 }}
            >
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Lightbulb className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200">
                UX Research & Design
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Conducting user research, creating personas, journey maps, and
                wireframes to solve user problems effectively.
              </p>
            </motion.div>

            <motion.div
              className="card group hover:shadow-xl transition-all duration-300"
              whileHover={{ y: -8 }}
            >
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Heart className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200">
                UI Design
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Creating beautiful, intuitive interfaces with attention to
                typography, color, and user experience principles.
              </p>
            </motion.div>

            <motion.div
              className="card group hover:shadow-xl transition-all duration-300"
              whileHover={{ y: -8 }}
            >
              <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-teal-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Code className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200">
                Frontend Development
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Building responsive, interactive web applications using React,
                TypeScript, and modern CSS frameworks.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Interests */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h2 className="text-3xl font-display font-bold text-center mb-12 text-gray-800 dark:text-gray-200">
            Beyond Design & Code
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {interests.map((interest, index) => {
              const IconComponent = interest.icon;
              return (
                <motion.div
                  key={index}
                  className="card text-center group hover:shadow-lg transition-all duration-300"
                  whileHover={{ y: -4 }}
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <IconComponent
                      className="text-gray-600 dark:text-gray-300"
                      size={24}
                    />
                  </div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200">
                    {interest.text}
                  </h4>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
