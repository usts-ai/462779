import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes, FaSearch, FaBell, FaUser } from 'react-icons/fa';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const menuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: { duration: 0.3, ease: "easeInOut" }
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: { duration: 0.3, ease: "easeInOut" }
    }
  };

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 shadow-lg backdrop-blur-sm' : 'bg-transparent'}`}>
      <motion.nav
        className="container mx-auto px-4 py-3 md:py-4 flex items-center justify-between"
        initial="hidden"
        animate="visible"
        variants={navVariants}
      >
        <motion.div 
          className="flex items-center" 
          variants={itemVariants}
        >
          <motion.div 
            className="text-3xl font-bold bg-gradient-to-r from-[#007BFF] to-[#40E0D0] bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            DevIA
          </motion.div>
        </motion.div>

        {/* Desktop Navigation */}
        <motion.div 
          className="hidden md:flex items-center space-x-8"
          variants={itemVariants}
        >
          <motion.a 
            href="#accueil" 
            className={`font-medium transition-colors ${scrolled ? 'text-gray-800 hover:text-[#007BFF]' : 'text-white hover:text-[#40E0D0]'}`}
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            Accueil
          </motion.a>
          <motion.a 
            href="#fonctionnalites" 
            className={`font-medium transition-colors ${scrolled ? 'text-gray-800 hover:text-[#007BFF]' : 'text-white hover:text-[#40E0D0]'}`}
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            Fonctionnalités
          </motion.a>
          <motion.a 
            href="#demo" 
            className={`font-medium transition-colors ${scrolled ? 'text-gray-800 hover:text-[#007BFF]' : 'text-white hover:text-[#40E0D0]'}`}
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            Démonstration
          </motion.a>
          <motion.a 
            href="#contact" 
            className={`font-medium transition-colors ${scrolled ? 'text-gray-800 hover:text-[#007BFF]' : 'text-white hover:text-[#40E0D0]'}`}
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            Contact
          </motion.a>
        </motion.div>

        <motion.div 
          className="hidden md:flex items-center space-x-4"
          variants={itemVariants}
        >
          <motion.button 
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            whileHover={{ scale: 1.1, backgroundColor: "#f3f4f6" }}
            whileTap={{ scale: 0.95 }}
          >
            <FaSearch className="text-gray-700" />
          </motion.button>
          <motion.button 
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors relative"
            whileHover={{ scale: 1.1, backgroundColor: "#f3f4f6" }}
            whileTap={{ scale: 0.95 }}
          >
            <FaBell className="text-gray-700" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </motion.button>
          <motion.button 
            className="flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white font-medium shadow-md hover:shadow-lg transition-shadow"
            whileHover={{ scale: 1.05, boxShadow: "0 10px 15px -3px rgba(0, 123, 255, 0.3), 0 4px 6px -2px rgba(0, 123, 255, 0.2)" }}
            whileTap={{ scale: 0.95 }}
          >
            <FaUser className="mr-2" />
            Connexion
          </motion.button>
        </motion.div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <motion.button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-md ${scrolled ? 'bg-gray-100 text-gray-800' : 'bg-white/20 text-white'}`}
            whileTap={{ scale: 0.9 }}
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Navigation Menu */}
      <motion.div 
        className="md:hidden overflow-hidden"
        initial="closed"
        animate={mobileMenuOpen ? "open" : "closed"}
        variants={menuVariants}
      >
        <div className={`px-4 py-3 ${scrolled ? 'bg-white shadow-inner' : 'bg-white/10 backdrop-blur-lg'}`}>
          <motion.div className="flex flex-col space-y-4">
            <a href="#accueil" className={`font-medium py-2 border-b border-gray-200 ${scrolled ? 'text-gray-800' : 'text-gray-800'}`}>
              Accueil
            </a>
            <a href="#fonctionnalites" className={`font-medium py-2 border-b border-gray-200 ${scrolled ? 'text-gray-800' : 'text-gray-800'}`}>
              Fonctionnalités
            </a>
            <a href="#demo" className={`font-medium py-2 border-b border-gray-200 ${scrolled ? 'text-gray-800' : 'text-gray-800'}`}>
              Démonstration
            </a>
            <a href="#contact" className={`font-medium py-2 ${scrolled ? 'text-gray-800' : 'text-gray-800'}`}>
              Contact
            </a>
            <div className="flex justify-between pt-3">
              <button className="p-2 rounded-full bg-gray-100">
                <FaSearch className="text-gray-700" />
              </button>
              <button className="p-2 rounded-full bg-gray-100 relative">
                <FaBell className="text-gray-700" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white font-medium shadow-md">
                <FaUser className="mr-2" />
                Connexion
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </header>
  );
};

export default Header;
