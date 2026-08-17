import React, { useState, useEffect } from "react";
import { FaInstagram, FaLinkedin, FaWhatsapp, FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";

function Home() {
  const [text, setText] = useState("");
  const fullText = "Hi, I'm Anandhu Shibu";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white font-sans overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <div className="flex flex-col items-center pt-[150px] justify-center text-center py-12 px-4 relative">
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

        {/* Profile Image with Animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            duration: 0.8,
          }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 blur-xl opacity-20 animate-pulse"></div>
          <img
            src="Profile.png"
            alt="Profile"
            className="rounded-full w-48 h-48 object-cover border-4 border-white shadow-2xl relative z-10"
          />
        </motion.div>

        {/* Name with Typing Animation */}
       <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-5xl font-bold mt-6"
        >
          <span className="bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
            {text}
            <span className="inline-block w-0.5 h-10 bg-blue-400 ml-1 animate-pulse" />
          </span>
        </motion.h1>

        {/* Description with Stagger Animation */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-4 max-w-2xl text-lg text-gray-300 leading-relaxed"
        >
          Full Stack Web Developer specializing in Python Django, PHP Laravel with expertise
          in JavaScript, React, PostgreSQL.
        </motion.p>

        {/* Resume Button with Hover Animation */}
        <motion.a
          href="/Anandhu-Shibu.pdf"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)",
          }}
          whileTap={{ scale: 0.95 }}
          className="mt-6 inline-block px-8 py-3 border-2 border-blue-500 text-blue-500 rounded-full font-semibold hover:bg-blue-500 hover:text-white transition-all duration-300 relative overflow-hidden group"
        >
          <span className="relative z-10">View My Resume</span>
          <span className="absolute inset-0 bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
        </motion.a>

        {/* Connect Text with Fade In */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-10 text-sm text-gray-400 tracking-wider uppercase"
        >
          Connect with me
        </motion.p>

        {/* Social Icons with Stagger Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex gap-6 mt-4 text-2xl"
        >
          {[
            {
              icon: FaWhatsapp,
              href: "https://wa.me/9526014914",
              color: "hover:text-green-500",
            },
            {
              icon: FaPhoneAlt,
              href: "tel:+919526014914",
              color: "hover:text-yellow-400",
            },
            {
              icon: MdEmail,
              href: "mailto:anandhushibu22@gmail.com",
              color: "hover:text-red-400",
            },
            {
              icon: FaInstagram,
              href: "https://www.instagram.com/ana_dhuuuu",
              color: "hover:text-pink-500",
            },
            {
              icon: FaLinkedin,
              href: "https://www.linkedin.com/in/anandhu-shibu",
              color: "hover:text-blue-500",
            },
            {
              icon: FaGithub,
              href: "https://github.com/AnandhuShibu",
              color: "hover:text-gray-400",
            },
          ].map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 + index * 0.1, duration: 0.5 }}
              whileHover={{
                scale: 1.3,
                rotate: 5,
                transition: { type: "spring", stiffness: 300 },
              }}
              whileTap={{ scale: 0.8 }}
              className={`${item.color} transition duration-300 relative group`}
            >
              <item.icon />
              {/* Glow effect on hover */}
              <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl bg-current"></span>
            </motion.a>
          ))}
        </motion.div>

        {/* Floating Particles Animation */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-400 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: 0.3,
              }}
              animate={{
                y: [null, -100, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 5 + Math.random() * 5,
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
      </div>

      <Footer />
    </div>
  );
}

export default Home;