import React from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Experience() {
  const experiences = [
    {
      company: "IT Professionals Co-operative Society Ltd (ITPCOS)",
      position: "Full Stack Developer",
      duration: "September 2026 - Present",
      location: "Thiruvananthapuram (On-site)",
      description: [
        "Developed and maintained full-stack web applications using Python Django, PHP Laravel and React",
        "Optimized database queries and improved application performance",
      ],
      technologies: ["Python", "Django", "PHP", "Laravel", "MySQL", "ORM"],
      logo: "itpcos_logo.jpg",
    },
    {
      company: "Decasync Innovations Private Limited",
      position: "Full Stack Developer",
      duration: "July 2025 - September 2026",
      location: "Kochi (Remote)",
      description: [
        "Developed and maintained full-stack web applications using Python Django, PHP Laravel and React",
        "Implemented RESTful APIs and integrated third-party services",
        "Optimized database queries and improved application performance",
      ],
      technologies: ["Python", "Django", "PHP", "Laravel", "PostgreSQL", "MySQL", "MongoDB", "ORM", "React.js", "Inertia.js", "Agile (Scrum)"],
      logo: "decasync_logo.jpg",
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.6,
      },
    },
  };

  const timelineVariants = {
    hidden: { height: 0 },
    visible: {
      height: "100%",
      transition: {
        duration: 1,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white pt-[130px] pb-20 px-4 sm:px-6 overflow-hidden relative">
      <Navbar />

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

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-300 mb-4">Work Experience</h2>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "6rem" }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-green-500 mx-auto mb-4 rounded"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            My professional journey and experience in the tech industry
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative"
        >
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-green-500 h-full">
            <motion.div
              variants={timelineVariants}
              initial="hidden"
              animate="visible"
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-blue-500 via-purple-500 to-green-500"
            />
          </div>

          {/* Experience Items */}
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`flex flex-col md:flex-row items-start md:items-center mb-12 ${
                index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
              }`}
            >
              {/* Content - Left Side */}
              <div
                className={`w-full md:w-1/2 ${
                  index % 2 === 0 ? "md:pr-8" : "md:pl-8 md:order-2"
                }`}
              >
                <motion.div
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 20px 60px rgba(59, 130, 246, 0.2)",
                  }}
                  className="bg-[#1e293b] p-6 rounded-xl shadow-lg border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300"
                >
                  {/* Company Logo */}
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <span className="text-2xl"><img src={exp.logo} alt="Company Logo" /></span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-200">
                        {exp.company}
                      </h3>
                      <p className="text-sm text-blue-400">{exp.position}</p>
                    </div>
                  </div>

                  {/* Duration & Location */}
                  <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-3">
                    <span className="flex items-center gap-1">
                      <span>📅</span> {exp.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <span>📍</span> {exp.location}
                    </span>
                  </div>

                  {/* Description */}
                  <ul className="space-y-2 text-sm text-gray-300 mb-4">
                    {exp.description.map((item, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-start gap-2"
                      >
                        <span className="text-blue-400 mt-1">▸</span>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        whileHover={{ scale: 1.1 }}
                        className="text-xs px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Timeline Dot */}
              <div className="hidden md:flex w-8 h-8 absolute left-1/2 transform -translate-x-1/2 bg-blue-500 rounded-full border-4 border-[#0f172a] z-10">
                <motion.div
                  className="w-full h-full bg-blue-500 rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [1, 0.5, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </div>

              {/* Empty space for right side */}
              <div
                className={`hidden md:block w-1/2 ${
                  index % 2 === 0 ? "order-2" : "order-1"
                }`}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}

export default Experience;