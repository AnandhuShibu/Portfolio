import React from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Projects() {
  const projects = [
    
    {
      title: "CRP – Accounting Application",
      description: "Accounting application with financial reporting, multi-currency support, Excel export, and forecast analysis.",
      image: "crp.webp",
      technologies: "Python, Django, ORM, MySQL, HTML, CSS, Javascript, Agile (Scrum)",
      // githubLink: "",
      // liveLink: "",
    },
    {
      title: "CMS – College Management System",
      description: "College management system to manage students, courses, departments, faculty, and administrative workflows through a centralized platform.",
      image: "cms.jpg",
      technologies: "PHP, Laravel, MySQL, ORM, React, Tailwind, JavaScript, Agile (Scrum)",
      // githubLink: "",
      // liveLink: "",
    },
    {
      title: "E-Commerce",
      description: "Art Canva – An e-commerce site for selling wall paints.",
      image: "ecommerce.png",
      technologies: "Python, Django, HTML&CSS, Bootstrap, Postgresql, ORM",
      githubLink: "https://github.com/AnandhuShibu/Artcanva-Ecommerce-project.git",
      // liveLink: "",
    },
    {
      title: "Netflix-Clone",
      description: "Created a Netflix clone using React.",
      technologies: "React, Javascript, Firebase, Tailwind",
      image: "netflix.png",
      githubLink: "https://github.com/AnandhuShibu/Netflix-clone.git",
      // liveLink: "",
    },

  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.6,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white pt-[130px] pb-20 px-6 sm:px-12 overflow-hidden relative">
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

      {/* Title Section */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <h2 className="text-4xl font-bold text-gray-300 text-center mb-4">
          Projects
        </h2>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "6rem" }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="h-1 bg-gradient-to-r from-blue-500 to-green-500 mx-auto mb-12 rounded"
        />
      </motion.div>

      {/* Projects Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 relative z-10"
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover={{
              y: -10,
              scale: 1.02,
              boxShadow: "0 20px 60px rgba(59, 130, 246, 0.3)",
            }}
            whileTap={{ scale: 0.98 }}
            className="relative group bg-[#1e293b] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-700/50 hover:border-blue-500/50"
          >
            {/* Image Container */}
            <div className="relative overflow-hidden">
              <motion.img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                whileHover={{
                  scale: 1.05,
                }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Overlay gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e293b] via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
            </div>

            {/* Hover buttons with animation */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileHover={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute top-4 right-4 flex flex-col space-y-2"
            >
              {project.githubLink && (
                <motion.a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-4 py-2 rounded-lg shadow-lg backdrop-blur-sm bg-opacity-90 font-medium"
                >
                  <i className="fab fa-github mr-1"></i> GitHub
                </motion.a>
              )}
              {project.liveLink && (
                <motion.a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-green-600 hover:bg-green-700 text-white text-xs px-4 py-2 rounded-lg shadow-lg backdrop-blur-sm bg-opacity-90 font-medium"
                >
                  <i className="fas fa-external-link-alt mr-1"></i> Live
                </motion.a>
              )}
            </motion.div>

            {/* Content */}
            <div className="p-5">
              <motion.h3
                className="text-xl font-semibold mb-2 text-gray-200 group-hover:text-blue-400 transition-colors duration-300"
                whileHover={{ x: 5 }}
              >
                {project.title}
              </motion.h3>
              <p className="text-sm text-gray-300 mb-2 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1 mt-3">
                {project.technologies.split(', ').map((tech, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="text-xs px-2 py-1 bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Bottom glow line */}
            <motion.div
              className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-green-500"
              initial={{ width: 0 }}
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>
        ))}
      </motion.div>

      <Footer />
    </div>
  );
}

export default Projects;