import React from 'react';
import { motion } from 'framer-motion';
import { FaTwitter, FaLinkedinIn, FaGithub, FaEnvelope, FaArrowUp } from 'react-icons/fa';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const socialIconVariants = {
    hover: {
      scale: 1.2,
      rotate: 5,
      transition: { duration: 0.3 }
    }
  };

  return (
    <motion.footer 
      className="bg-gradient-to-r from-[#0D47A1] via-[#007BFF] to-[#40E0D0] text-white"
      initial="hidden"
      whileInView="visible"
      variants={footerVariants}
      viewport={{ once: true, amount: 0.1 }}
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <motion.div className="md:col-span-4" variants={itemVariants}>
            <motion.h3 
              className="text-3xl font-bold mb-4 bg-clip-text text-white"
              whileHover={{ scale: 1.05 }}
            >
              DevIA
            </motion.h3>
            <p className="mb-4 text-gray-100 max-w-md">
              Notre agent intelligent transforme la gestion des appels d'offres en automatisant l'analyse et en générant des résumés précis pour une prise de décision optimale.
            </p>
            <div className="flex space-x-4 mt-6">
              <motion.a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30"
                variants={socialIconVariants}
                whileHover="hover"
              >
                <FaTwitter className="text-white" />
              </motion.a>
              <motion.a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30"
                variants={socialIconVariants}
                whileHover="hover"
              >
                <FaLinkedinIn className="text-white" />
              </motion.a>
              <motion.a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30"
                variants={socialIconVariants}
                whileHover="hover"
              >
                <FaGithub className="text-white" />
              </motion.a>
            </div>
          </motion.div>

          <motion.div className="md:col-span-2" variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-4">Produit</h4>
            <ul className="space-y-2">
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-200 hover:text-white transition-colors"
                  whileHover={{ x: 5 }}
                >
                  Fonctionnalités
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-200 hover:text-white transition-colors"
                  whileHover={{ x: 5 }}
                >
                  Témoignages
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-200 hover:text-white transition-colors"
                  whileHover={{ x: 5 }}
                >
                  Tarification
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-200 hover:text-white transition-colors"
                  whileHover={{ x: 5 }}
                >
                  FAQ
                </motion.a>
              </li>
            </ul>
          </motion.div>

          <motion.div className="md:col-span-2" variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-4">Ressources</h4>
            <ul className="space-y-2">
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-200 hover:text-white transition-colors"
                  whileHover={{ x: 5 }}
                >
                  Blog
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-200 hover:text-white transition-colors"
                  whileHover={{ x: 5 }}
                >
                  Documentation
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-200 hover:text-white transition-colors"
                  whileHover={{ x: 5 }}
                >
                  Tutoriels
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-200 hover:text-white transition-colors"
                  whileHover={{ x: 5 }}
                >
                  Communauté
                </motion.a>
              </li>
            </ul>
          </motion.div>

          <motion.div className="md:col-span-2" variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-4">Entreprise</h4>
            <ul className="space-y-2">
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-200 hover:text-white transition-colors"
                  whileHover={{ x: 5 }}
                >
                  À propos
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-200 hover:text-white transition-colors"
                  whileHover={{ x: 5 }}
                >
                  Carrières
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-200 hover:text-white transition-colors"
                  whileHover={{ x: 5 }}
                >
                  Partenaires
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-200 hover:text-white transition-colors"
                  whileHover={{ x: 5 }}
                >
                  Presse
                </motion.a>
              </li>
            </ul>
          </motion.div>

          <motion.div className="md:col-span-2" variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <motion.a 
              href="mailto:contact@devia.com" 
              className="flex items-center text-gray-200 hover:text-white mb-3 transition-colors"
              whileHover={{ x: 5 }}
            >
              <FaEnvelope className="mr-2" /> contact@devia.com
            </motion.a>
            <motion.button
              className="bg-white text-[#007BFF] px-4 py-2 rounded-full font-medium mt-4 hover:bg-gray-100 transition-colors flex items-center"
              whileHover={{ scale: 1.05, boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)" }}
              whileTap={{ scale: 0.95 }}
            >
              Nous contacter
            </motion.button>
          </motion.div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center">
          <motion.p variants={itemVariants} className="text-sm text-gray-200">
            &copy; {new Date().getFullYear()} DevIA. Tous droits réservés.
          </motion.p>
          <motion.div variants={itemVariants} className="flex space-x-4 mt-4 md:mt-0 text-sm text-gray-200">
            <a href="#" className="hover:text-white">Conditions d'utilisation</a>
            <a href="#" className="hover:text-white">Politique de confidentialité</a>
            <a href="#" className="hover:text-white">Mentions légales</a>
          </motion.div>
          <motion.button
            onClick={scrollToTop}
            className="hidden md:flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mt-4 md:mt-0 hover:bg-white/30 transition-colors"
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            variants={itemVariants}
          >
            <FaArrowUp className="text-white" />
          </motion.button>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
