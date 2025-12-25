import React from 'react';
import { motion } from 'framer-motion';
import { FaLeaf, FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut', staggerChildren: 0.2 },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.footer
      className="bg-gradient-to-r from-green-800 to-green-600 text-white py-12 px-6 md:px-12 lg:px-24"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={footerVariants}
    >
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Project Info Section */}
        <motion.div variants={childVariants} className="flex flex-col items-center md:items-start">
          <div className="flex items-center mb-4">
            <FaLeaf className="text-3xl mr-2 text-green-300" />
            <h3 className="text-2xl font-bold">TeaGuard AI</h3>
          </div>
          <p className="text-center md:text-left text-sm opacity-90">
            Empowering tea farmers with AI-driven disease detection for healthier crops and sustainable agriculture.
          </p>
        </motion.div>

        {/* Links Section */}
        <motion.div variants={childVariants} className="flex flex-col items-center md:items-start">
          <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/" className="hover:text-green-300 transition-colors duration-300">Home</a>
            </li>
            <li>
              <a href="/about" className="hover:text-green-300 transition-colors duration-300">About Project</a>
            </li>
            <li>
              <a href="/detect" className="hover:text-green-300 transition-colors duration-300">Disease Detector</a>
            </li>
            <li>
              <a href="/contact" className="hover:text-green-300 transition-colors duration-300">Contact Us</a>
            </li>
          </ul>
        </motion.div>

        {/* Social & Contact Section */}
        <motion.div variants={childVariants} className="flex flex-col items-center md:items-start">
          <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
          <div className="flex space-x-4 mb-4">
            <motion.a
              href="https://facebook.com"
              className="text-xl hover:text-green-300 transition-colors duration-300"
              whileHover={{ scale: 1.2, rotate: 5 }}
            >
              <FaFacebookF />
            </motion.a>
            <motion.a
              href="https://twitter.com"
              className="text-xl hover:text-green-300 transition-colors duration-300"
              whileHover={{ scale: 1.2, rotate: 5 }}
            >
              <FaTwitter />
            </motion.a>
            <motion.a
              href="https://linkedin.com"
              className="text-xl hover:text-green-300 transition-colors duration-300"
              whileHover={{ scale: 1.2, rotate: 5 }}
            >
              <FaLinkedinIn />
            </motion.a>
            <motion.a
              href="https://instagram.com"
              className="text-xl hover:text-green-300 transition-colors duration-300"
              whileHover={{ scale: 1.2, rotate: 5 }}
            >
              <FaInstagram />
            </motion.a>
          </div>
          <p className="text-sm opacity-90">Email: support@teaguard.ai</p>
        </motion.div>
      </div>

      {/* Copyright */}
      <motion.div
        variants={childVariants}
        className="mt-8 pt-8 border-t border-green-500 text-center text-sm opacity-80"
      >
        &copy; {new Date().getFullYear()} TeaGuard AI. All rights reserved. Built with ❤️ for sustainable farming.
      </motion.div>
    </motion.footer>
  );
};

export default Footer;