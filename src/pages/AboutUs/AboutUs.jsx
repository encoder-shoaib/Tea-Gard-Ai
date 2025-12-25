import React from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaLeaf } from 'react-icons/fa';
import debu from '../../assets/img/531410754_1974686770034549_38486.jpg';
import shoaib from '../../assets/img/my photo.png'

const AboutUs = () => {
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

  const teamMembers = [
    {
      name: 'Shoaib',
      role: 'Lead Researcher & ML Specialist',
      bio: 'A final-year university student specializing in machine learning and artificial intelligence. Passionate about applying AI to real-world problems in agriculture. Responsible for model training and dataset management.',
      image: shoaib,
    },
    {
      name: 'Debu',
      role: 'Frontend Developer & Data Analyst',
      bio: 'A dedicated university student with expertise in web development and data analysis. Focused on creating user-friendly interfaces for farmers and analyzing agricultural data to improve model accuracy.',
      image: debu,
    },
  ];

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
            <FaUsers className="mr-2 text-green-600" /> About Us
          </motion.h1>
          <motion.p variants={childVariants} className="text-lg text-gray-700">
            Meet the dedicated team behind TeaGuard AI, a university research project revolutionizing tea leaf disease detection.
          </motion.p>
        </motion.section>

        {/* Introduction Section */}
        <motion.section
          className="mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <motion.h2 variants={childVariants} className="text-2xl font-semibold text-green-700 mb-4 flex items-center">
            <FaLeaf className="mr-2 text-green-500" /> Our Mission
          </motion.h2>
          <motion.p variants={childVariants} className="text-gray-600">
            As a two-member team of university students, we are committed to bridging the gap between advanced AI technologies and practical agricultural needs. Our final defense research project, "AI in Agriculture: Detecting Tea Leaf Diseases Using ML & DL Technologies," aims to empower tea farmers with accessible tools for early disease detection, promoting sustainable farming practices and reducing crop losses.
          </motion.p>
        </motion.section>

        {/* Team Members Section */}
        <motion.section
          className="mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <motion.h2 variants={childVariants} className="text-2xl font-semibold text-green-700 mb-6 text-center">
            Our Team
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                variants={childVariants}
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex flex-col items-center mb-4">
                  <img src={member.image} alt={member.name} className="w-35J h-24 rounded-xl object-cover mb-2" />
                  <h3 className="text-xl font-bold text-green-800">{member.name}</h3>
                  <p className="text-sm text-gray-500">{member.role}</p>
                </div>
                <p className="text-gray-600 text-center">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Closing Section */}
        <motion.section
          className="text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <motion.p variants={childVariants} className="text-gray-700 mb-4">
            We are passionate about innovation in agriculture and look forward to contributing to a greener future.
          </motion.p>
          <motion.a
            href="/contact"
            variants={childVariants}
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition-colors duration-300"
          >
            Get in Touch
          </motion.a>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default AboutUs;