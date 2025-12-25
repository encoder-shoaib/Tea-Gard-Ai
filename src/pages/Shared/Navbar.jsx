import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Home, Info, LogIn } from 'lucide-react';
import { FaLeaf, FaUserFriends } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Navbar = () => {
  // Animation variants
  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
    hover: { scale: 1.05, transition: { duration: 0.2 } },
  };

  return (
    <motion.nav
      initial="hidden"
      animate="visible"
      variants={navVariants}
      className="bg-green-600 text-white shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <FaLeaf className="text-3xl" />
              <span className="font-bold text-xl">TeaGuard AI</span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <motion.div variants={itemVariants} whileHover="hover">
              <Link to="/" className="flex items-center gap-1 px-3 py-2 rounded-md hover:bg-green-700 transition">
                <Home className="w-5 h-5" />
                Home
              </Link>
            </motion.div>
            <motion.div variants={itemVariants} whileHover="hover">
              <Link to="/aboutProject" className="flex items-center gap-1 px-3 py-2 rounded-md hover:bg-green-700 transition">
                <Info className="w-5 h-5" />
                About Project
              </Link>
            </motion.div>
            <motion.div variants={itemVariants} whileHover="hover">
              <Link to="/aboutUs" className="flex items-center gap-1 px-3 py-2 rounded-md hover:bg-green-700 transition">
                <Info className="w-5 h-5" />
                About Us
              </Link>
            </motion.div>
            <motion.div variants={itemVariants} whileHover="hover">
              <Link to="/ContactUs" className="flex items-center gap-1 px-3 py-2 rounded-md hover:bg-green-700 transition">
                <Info className="w-5 h-5" />
                Contact Us
              </Link>
            </motion.div>
            {/* Add more links as needed, e.g., Contact */}
          </div>

          {/* Auth Links */}
          <div className="flex items-center space-x-4">
            <motion.div variants={itemVariants} whileHover="hover">
              <Link to="/login" className="flex items-center gap-1 px-3 py-2 rounded-md hover:bg-green-700 transition">
                <LogIn className="w-5 h-5" />
                Login
              </Link>
            </motion.div>
            <motion.div variants={itemVariants} whileHover="hover">
              <Link to="/register" className="btn btn-outline btn-sm border-white text-white hover:bg-white hover:text-green-600">
                Register
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Button (Optional, if needed for responsiveness) */}
          <div className="md:hidden flex items-center">
            <button className="btn btn-ghost">
              <Leaf className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;