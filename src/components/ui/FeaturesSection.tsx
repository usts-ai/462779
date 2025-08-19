import React from 'react';
import { motion } from 'framer-motion';
import { FaFileAlt, FaRobot, FaPuzzlePiece, FaChartLine, FaLightbulb, FaUserFriends } from 'react-icons/fa';
import ScrollReveal from '../animations/ScrollReveal';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: <FaFileAlt className="w-6 h-6" />,
      title: "Lecture Automatique",
      description: "Analyse intelligente des documents d'appels d'offres dans différents formats (PDF, Word, Excel).",
      color: "from-blue-400 to-blue-600"
    },
    {
      icon: <FaRobot className="w-6 h-6" />,
      title: "IA Avancée",
      description: "Technologie d'intelligence artificielle qui identifie les compétences clés et les exigences spécifiques.",
      color: "from-purple-400 to-purple-600"
    },
    {
      icon: <FaPuzzlePiece className="w-6 h-6" />,
      title: "Intégration Fluide",
      description: "Connexion native avec Notion, SharePoint et Google Workspace pour une collaboration optimisée.",
      color: "from-green-400 to-green-600"
    },
    {
      icon: <FaChartLine className="w-6 h-6" />,
      title: "Analyse Prédictive",
      description: "Suggestions de partenaires pertinents basées sur l'historique et les critères de réussite.",
      color: "from-red-400 to-red-600"
    },
    {
      icon: <FaLightbulb className="w-6 h-6" />,
      title: "Synthèse Intelligente",
      description: "Génération automatique de résumés pertinents et de mémoires techniques collaboratifs.",
      color: "from-yellow-400 to-yellow-600"
    },
    {
      icon: <FaUserFriends className="w-6 h-6" />,
      title: "Collaboration Améliorée",
      description: "Partage et co-édition des documents générés avec votre équipe et vos partenaires.",
      color: "from-teal-400 to-teal-600"
    }
  ];

  return (
    <section id="fonctionnalites" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold text-[#007BFF] uppercase tracking-wider mb-2">Nos fonctionnalités</h2>
            <h3 className="text-4xl font-bold mb-6">Simplifiez votre processus de réponse aux appels d'offres</h3>
            <p className="max-w-2xl mx-auto text-gray-600">
              Notre solution d'intelligence artificielle transforme votre façon de traiter les appels d'offres, 
              en automatisant les tâches chronophages et en vous aidant à prendre les meilleures décisions.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <motion.div
                className="bg-white rounded-xl p-6 border border-gray-100 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full"
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} flex items-center justify-center text-white mb-6`}>
                  {feature.icon}
                </div>
                <h4 className="text-xl font-semibold mb-3">{feature.title}</h4>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal direction="up" delay={0.5}>
          <div className="mt-16 text-center">
            <motion.button
              className="px-8 py-3 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white font-medium rounded-full shadow-md"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 15px -3px rgba(0, 123, 255, 0.3), 0 4px 6px -2px rgba(0, 123, 255, 0.2)" }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrir toutes nos fonctionnalités
            </motion.button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FeaturesSection;
