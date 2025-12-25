import React from 'react';
import { motion } from 'framer-motion';
import { FaLeaf, FaBrain, FaDatabase, FaChartLine, FaUsers, FaRocket } from 'react-icons/fa';

const AboutProject = () => {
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
            <FaLeaf className="mr-2 text-green-600" /> About TeaGuard AI Project
          </motion.h1>
          <motion.p variants={childVariants} className="text-lg text-gray-700">
            Revolutionizing tea farming with AI-powered disease detection for sustainable agriculture.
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
            <FaBrain className="mr-2 text-green-500" /> Introduction
          </motion.h2>
          <motion.p variants={childVariants} className="text-gray-600">
            This project, titled "AI in Agriculture: Detecting Tea Leaf Diseases Using ML & DL Technologies," focuses on leveraging machine learning and deep learning to identify diseases in tea leaves. By analyzing images of tea leaves, our system helps farmers detect issues early, reducing crop loss and promoting eco-friendly practices.
          </motion.p>
        </motion.section>

        {/* Dataset Section */}
        <motion.section
          className="mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <motion.h2 variants={childVariants} className="text-2xl font-semibold text-green-700 mb-4 flex items-center">
            <FaDatabase className="mr-2 text-green-500" /> Dataset
          </motion.h2>
          <motion.p variants={childVariants} className="text-gray-600 mb-4">
            Our dataset is structured as follows:
          </motion.p>
          <motion.ul variants={childVariants} className="list-disc list-inside text-gray-600 space-y-2">
            <li>Brown Blight Leaf: 209 images</li>
            <li>Caterpillar: 235 images</li>
            <li>Healthy Leaf: 270 images</li>
            <li>Leaf Rust: 230 images</li>
            <li>Red Spider: 179 images</li>
            <li>Tea Mosquito Bug: 236 images</li>
          </motion.ul>
        </motion.section>

        {/* Methodology Section */}
        <motion.section
          className="mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <motion.h2 variants={childVariants} className="text-2xl font-semibold text-green-700 mb-4 flex items-center">
            <FaChartLine className="mr-2 text-green-500" /> Methodology
          </motion.h2>
          <motion.p variants={childVariants} className="text-gray-600">
            We trained our models using Google Colab with EfficientNetV2-B0 architecture, achieving an impressive 97% accuracy. The system processes uploaded images to classify diseases accurately.
          </motion.p>
        </motion.section>

        {/* Team Section */}
        <motion.section
          className="mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <motion.h2 variants={childVariants} className="text-2xl font-semibold text-green-700 mb-4 flex items-center">
            <FaUsers className="mr-2 text-green-500" /> Our Team
          </motion.h2>
          <motion.p variants={childVariants} className="text-gray-600">
            A dedicated group of university students passionate about AI and agriculture, working on this as our final defense research project.
          </motion.p>
        </motion.section>

        {/* Future Plans Section */}
        <motion.section
          className="mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <motion.h2 variants={childVariants} className="text-2xl font-semibold text-green-700 mb-4 flex items-center">
            <FaRocket className="mr-2 text-green-500" /> Future Plans
          </motion.h2>
          <motion.p variants={childVariants} className="text-gray-600">
            Expand to more crop types, integrate mobile apps, and collaborate with agricultural experts for real-world deployment.
          </motion.p>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default AboutProject;