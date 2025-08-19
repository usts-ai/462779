import React, { useEffect, useRef } from 'react';
import { motion, Variants } from 'framer-motion';
import { FaAngleRight, FaPlay } from 'react-icons/fa';

const HeroSection: React.FC = () => {
  const videoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('play-animation');
        }
      },
      { threshold: 0.5 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, []);

  const heroVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeInOut" }
    }
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0 10px 15px -3px rgba(0, 123, 255, 0.2), 0 4px 6px -2px rgba(0, 123, 255, 0.1)",
      transition: { type: "spring" as const, stiffness: 400, damping: 10 }
    },
    tap: { scale: 0.95 }
  };

  return (
    <section id="accueil" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-r from-[#051937] via-[#004d7a] to-[#008793]">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-[#007BFF] filter blur-[100px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-64 h-64 rounded-full bg-[#40E0D0] filter blur-[80px] opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-40 right-20 w-80 h-80 rounded-full bg-[#7B1FA2] filter blur-[120px] opacity-10 animate-pulse delay-2000"></div>
      </div>

      <div className="container mx-auto px-4 py-12 md:py-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            className="lg:col-span-6"
            initial="hidden"
            animate="visible"
            variants={heroVariants}
          >
            <motion.h2 
              className="text-lg font-medium text-[#40E0D0] mb-4"
              variants={itemVariants}
            >
              Propulsé par l'Intelligence Artificielle
            </motion.h2>
            <motion.h1 
              className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
              variants={itemVariants}
            >
              Transformez vos <span className="bg-gradient-to-r from-[#40E0D0] to-[#7B1FA2] bg-clip-text text-transparent">appels d'offres</span> en opportunités gagnantes
            </motion.h1>
            <motion.p 
              className="text-lg text-gray-300 mb-8 max-w-lg"
              variants={itemVariants}
            >
              Notre agent intelligent analyse, résume et génère automatiquement des documents collaboratifs pour maximiser vos chances de succès sur les appels d'offres.
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap gap-4"
              variants={itemVariants}
            >
              <motion.button
                className="px-8 py-4 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white font-medium rounded-full flex items-center shadow-lg hover:shadow-xl"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Commencer maintenant <FaAngleRight className="ml-2" />
              </motion.button>
              <motion.button
                className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/30 font-medium rounded-full flex items-center hover:bg-white/20"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                <FaPlay className="mr-2" /> Voir la démo
              </motion.button>
            </motion.div>

            <motion.div 
              className="mt-12 flex items-center"
              variants={itemVariants}
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://source.unsplash.com/collection/139386/100x100?random=${i}`}
                    alt={`Utilisateur ${i}`}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <div className="ml-4">
                <p className="text-white"><span className="font-bold">+1200</span> utilisateurs satisfaits</p>
                <div className="flex items-center mt-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="ml-2 text-white text-sm">4.9/5</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="lg:col-span-6"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <div 
              ref={videoRef}
              className="relative rounded-2xl shadow-2xl bg-gradient-to-r p-1 from-[#007BFF] via-[#40E0D0] to-[#7B1FA2] overflow-hidden"
            >
              <div className="relative bg-gray-900 rounded-xl overflow-hidden aspect-video">
                <img 
                  src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80" 
                  alt="Intelligence artificielle en action" 
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/80 to-transparent flex items-center justify-center">
                  <motion.div 
                    className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center cursor-pointer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-[#007BFF] flex items-center justify-center shadow-lg">
                      <FaPlay className="text-white text-xl ml-1" />
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
            
            {/* Floating UI Elements */}
            <motion.div
              className="absolute top-1/4 -right-10 bg-white rounded-lg shadow-xl p-3 max-w-[280px] hidden md:block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                  AI
                </div>
                <div className="ml-2">
                  <p className="font-medium text-sm">Analyse complétée</p>
                </div>
              </div>
              <p className="text-xs text-gray-600">L'IA a identifié 8 compétences clés requises pour cet appel d'offres</p>
            </motion.div>
            
            <motion.div
              className="absolute bottom-10 -left-10 bg-white rounded-lg shadow-xl p-3 max-w-[280px] hidden md:block"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.6 }}
            >
              <div className="flex items-start">
                <div className="min-w-[32px] h-8 rounded-full bg-green-500 flex items-center justify-center text-white">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <div className="ml-2">
                  <p className="font-medium text-sm">Résumé généré avec succès</p>
                  <p className="text-xs text-gray-600 mt-1">Réduction de 85% du temps d'analyse par rapport au traitement manuel</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" fill="#ffffff">
          <path d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,192C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
