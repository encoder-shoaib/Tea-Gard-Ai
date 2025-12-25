import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

const ContactUs = () => {
  const pageVariants = {
    initial: { opacity: 0, y: 50 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -50 },
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, staggerChildren: 0.2 } },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 py-12 px-6 md:px-12 lg:px-24"
    >
      <div className="container mx-auto max-w-4xl">
        {/* Hero Section */}
        <motion.section
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <motion.h1 variants={childVariants} className="text-4xl font-bold text-green-800 mb-4 flex justify-center items-center">
            <FaPaperPlane className="mr-2 text-green-600" /> Contact Us
          </motion.h1>
          <motion.p variants={childVariants} className="text-lg text-gray-700">
            Get in touch with the TeaGuard AI team for inquiries, support, or collaborations.
          </motion.p>
        </motion.section>

        {/* Contact Information Section */}
        <motion.section
          className="mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <motion.h2 variants={childVariants} className="text-2xl font-semibold text-green-700 mb-6 text-center">
            Our Contact Details
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div variants={childVariants} className="flex flex-col items-center text-center">
              <FaMapMarkerAlt className="text-4xl text-green-600 mb-2" />
              <h3 className="text-xl font-bold text-green-800">Address</h3>
              <p className="text-gray-600">Daffodil Smart City (DSC), Birulia, Savar, Dhaka-1216, Bangladesh</p>
            </motion.div>
            <motion.div variants={childVariants} className="flex flex-col items-center text-center">
              <FaPhone className="text-4xl text-green-600 mb-2" />
              <h3 className="text-xl font-bold text-green-800">Phone</h3>
              <p className="text-gray-600">+880 1847 140 095</p>
              <p className="text-gray-600">+880 1811 458 841</p>
            </motion.div>
            <motion.div variants={childVariants} className="flex flex-col items-center text-center">
              <FaEnvelope className="text-4xl text-green-600 mb-2" />
              <h3 className="text-xl font-bold text-green-800">Email</h3>
              <p className="text-gray-600">support@teaguard.ai</p>
            </motion.div>
          </div>
        </motion.section>

        {/* Google Map Section */}
        <motion.section
          className="mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <motion.h2 variants={childVariants} className="text-2xl font-semibold text-green-700 mb-4 text-center">
            Our Location
          </motion.h2>
          <motion.div variants={childVariants} className="w-full h-96 rounded-lg overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3648.857!2d90.317472415419!3d23.876169979012345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c42ff1461b99%3A0x3d77aed53f579ef0!2sDaffodil+International+University!5e0!3m2!1sen!2sbd!4v1635752881462"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </motion.section>

        {/* Contact Form Section */}
        <motion.section
          className="mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <motion.h2 variants={childVariants} className="text-2xl font-semibold text-green-700 mb-6 text-center">
            Send Us a Message
          </motion.h2>
          <form className="bg-white p-6 rounded-lg shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input type="text" placeholder="Your Name" className="p-3 border border-gray-300 rounded-md" />
              <input type="email" placeholder="Your Email" className="p-3 border border-gray-300 rounded-md" />
            </div>
            <textarea placeholder="Your Message" rows="5" className="w-full p-3 border border-gray-300 rounded-md mb-4"></textarea>
            <button type="submit" className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition-colors duration-300">
              Send Message
            </button>
          </form>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default ContactUs;