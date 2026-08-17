import React, { useRef } from "react";
import { motion } from "framer-motion";
import emailjs from '@emailjs/browser';
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_ksg8b3w",    
        "template_4rp3iut",   
        form.current,
        "Vprnm51ebeiq8yyNE"     
      )
      .then(
        (result) => {
          alert("Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          alert("Oops! Something went wrong. Try again.");
          console.log(error.text);
        }
      );
  };

  // Animation variants for form fields
  const fieldVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.5,
        type: "spring",
        stiffness: 100,
      },
    }),
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white pt-[130px] flex flex-col justify-between px-4 sm:px-6 pb-20 overflow-hidden relative">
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

      <div className="flex flex-col items-center flex-grow relative z-10 w-full">
        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold text-gray-300 mb-4">Contact Me</h2>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "6rem" }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-green-500 mx-auto mb-6 rounded"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-gray-400 mb-10 max-w-md"
          >
            Have a question or want to work together? Feel free to reach out!
          </motion.p>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          ref={form}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="w-full max-w-md bg-transparent space-y-6"
          onSubmit={sendEmail}
        >
          {/* Name Field */}
          <motion.div
            custom={0}
            variants={fieldVariants}
            initial="hidden"
            animate="visible"
            className="relative"
          >
            <label className="block mb-2 font-medium text-gray-300">
              Full Name
              <span className="text-blue-400 ml-1">*</span>
            </label>
            <motion.input
              type="text"
              name="name"
              required
              whileFocus={{ scale: 1.02 }}
              className="w-full px-5 py-3.5 rounded-lg bg-[#1e293b] text-white focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-700/50 focus:border-blue-500 transition-all duration-300"
              placeholder="Enter your name"
            />
            <motion.div
              className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"
              initial={{ width: 0 }}
              whileFocus={{ width: "100%" }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          {/* Email Field */}
          <motion.div
            custom={1}
            variants={fieldVariants}
            initial="hidden"
            animate="visible"
            className="relative"
          >
            <label className="block mb-2 font-medium text-gray-300">
              Email Address
              <span className="text-blue-400 ml-1">*</span>
            </label>
            <motion.input
              type="email"
              name="email"
              required
              whileFocus={{ scale: 1.02 }}
              className="w-full px-5 py-3.5 rounded-lg bg-[#1e293b] text-white focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-700/50 focus:border-blue-500 transition-all duration-300"
              placeholder="Enter your email"
            />
            <motion.div
              className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"
              initial={{ width: 0 }}
              whileFocus={{ width: "100%" }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          {/* Message Field */}
          <motion.div
            custom={2}
            variants={fieldVariants}
            initial="hidden"
            animate="visible"
            className="relative"
          >
            <label className="block mb-2 font-medium text-gray-300">
              Message
              <span className="text-blue-400 ml-1">*</span>
            </label>
            <motion.textarea
              name="message"
              rows="5"
              required
              whileFocus={{ scale: 1.02 }}
              className="w-full px-5 py-3.5 rounded-lg bg-[#1e293b] text-white focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-700/50 focus:border-blue-500 transition-all duration-300 resize-none"
              placeholder="Your message..."
            />
            <motion.div
              className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"
              initial={{ width: 0 }}
              whileFocus={{ width: "100%" }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          {/* Submit Button */}
          <motion.div
            custom={3}
            variants={fieldVariants}
            initial="hidden"
            animate="visible"
            className="text-right"
          >
            <motion.button
              type="submit"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)",
              }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3.5 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 text-white font-semibold shadow-lg relative overflow-hidden group"
            >
              <span className="relative z-10">Send Message</span>
              {/* Button shine effect */}
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
            </motion.button>
          </motion.div>
        </motion.form>
      </div>

      <Footer />
    </div>
  );
}

export default Contact;