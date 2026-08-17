import React from 'react'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Skills() {
  // Animation variants for cards
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        type: "spring",
        stiffness: 100,
      },
    }),
  }

  // Skill categories with their items
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "PYTHON", icon: "python.png" },
        { name: "PHP", icon: "php.png" },
        { name: "JAVASCRIPT", icon: "javascript.png" },
      ],
    },
    {
      title: "Backend & Databases",
      skills: [
        { name: "DJANGO", icon: "django.png" },
        { name: "LARAVEL", icon: "Laravel.svg.webp" },
        { name: "POSTGRESQL", icon: "postgresql.png" },
        { name: "MYSQL", icon: "mysql.png" },
        { name: "MONGO DB", icon: "mongodb.png" },
      ],
    },
    {
      title: "Frontend",
      skills: [
        { name: "REACT", icon: "react.png" },
        { name: "TAILWIND", icon: "tailwind.png" },
        { name: "HTML", icon: "html.png" },
        { name: "CSS", icon: "css.png" },
        { name: "BOOTSTRAP", icon: "bootstrap.png" },
      ],
    },
    {
      title: "Tools & Technologies",
      skills: [
        { name: "INERTIA . JS", icon: "inertia.png" },
        { name: "GIT", icon: "git.png" },
        { name: "POSTMAN", icon: "postman.png" },
        { name: "VS CODE", icon: "vscode.png" },
        
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white font-sans overflow-hidden">
      <Navbar />

      {/* Skills Section */}
      <div className="text-center pt-[130px] pb-20 bg-[#0f172a] relative">
        {/* Animated Background Circles */}
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-5"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Floating Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-400 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: 0.2,
              }}
              animate={{
                y: [null, -100, 0],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 4 + Math.random() * 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 3,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        {/* Title with Animation */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl text-gray-300 font-bold"
        >
          Skills
        </motion.h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "8rem" }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="h-1 bg-gradient-to-r from-blue-500 to-green-500 mx-auto mt-2 mb-8 rounded"
        />

        {/* Skill Categories */}
        {skillCategories.map((category, categoryIndex) => (
          <div key={categoryIndex} className="mb-12">
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-2xl text-gray-300 font-semibold mb-6"
            >
              {category.title}
            </motion.h2>

            <div className="flex justify-center gap-8 flex-wrap px-4 max-w-6xl mx-auto">
              {category.skills.map((skill, skillIndex) => (
                <motion.div
                  key={skillIndex}
                  custom={skillIndex}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{
                    scale: 1.1,
                    rotate: 2,
                    boxShadow: "0 20px 60px rgba(59, 130, 246, 0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#1e293b] p-6 rounded-xl shadow-lg w-36 flex flex-col items-center border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 relative group"
                >
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <motion.img
                    src={skill.icon}
                    alt={skill.name}
                    className="w-14 h-14 mb-4 relative z-10"
                    whileHover={{
                      rotate: [0, -10, 10, -10, 0],
                      transition: { duration: 0.5 },
                    }}
                  />
                  <p className="text-sm text-gray-300 font-semibold relative z-10">
                    {skill.name}
                  </p>
                  
                  {/* Animated underline on hover */}
                  <motion.div
                    className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-green-400"
                    whileHover={{ width: "60%" }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  )
}

export default Skills