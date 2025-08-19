import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa';
import ScrollReveal from '../animations/ScrollReveal';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold text-[#007BFF] uppercase tracking-wider mb-2">Contactez-nous</h2>
            <h3 className="text-4xl font-bold mb-6">Démarrez votre transformation numérique</h3>
            <p className="max-w-2xl mx-auto text-gray-600">
              Notre équipe d'experts est à votre disposition pour répondre à toutes vos questions et vous accompagner dans l'intégration de notre solution.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <ScrollReveal direction="left" className="lg:col-span-2">
            <div className="bg-gradient-to-br from-[#051937] via-[#004d7a] to-[#008793] text-white p-8 rounded-2xl shadow-xl h-full">
              <h4 className="text-2xl font-bold mb-6">Prenons contact</h4>
              <p className="mb-8 text-gray-100">
                Vous avez des questions sur notre solution d'IA pour les appels d'offres ? Notre équipe se fera un plaisir de vous aider.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mr-4 flex-shrink-0">
                    <FaEnvelope className="text-white" />
                  </div>
                  <div>
                    <p className="font-medium mb-1">Email</p>
                    <p className="text-gray-200">contact@devia.com</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mr-4 flex-shrink-0">
                    <FaPhone className="text-white" />
                  </div>
                  <div>
                    <p className="font-medium mb-1">Téléphone</p>
                    <p className="text-gray-200">+33 1 23 45 67 89</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mr-4 flex-shrink-0">
                    <FaMapMarkerAlt className="text-white" />
                  </div>
                  <div>
                    <p className="font-medium mb-1">Adresse</p>
                    <p className="text-gray-200">123 Avenue de l'Innovation<br/>75001 Paris, France</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-12">
                <p className="font-medium mb-4">Suivez-nous</p>
                <div className="flex space-x-4">
                  <motion.a 
                    href="#" 
                    className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <FaLinkedin className="text-white" />
                  </motion.a>
                  <motion.a 
                    href="#" 
                    className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <FaTwitter className="text-white" />
                  </motion.a>
                  <motion.a 
                    href="#" 
                    className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <FaFacebook className="text-white" />
                  </motion.a>
                </div>
              </div>
            </div>
          </ScrollReveal>
          
          <ScrollReveal direction="right" className="lg:col-span-3">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h4 className="text-2xl font-bold mb-6">Envoyez-nous un message</h4>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                    <input 
                      type="text" 
                      id="name" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#007BFF] focus:border-transparent outline-none transition-all" 
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#007BFF] focus:border-transparent outline-none transition-all" 
                      placeholder="Votre email"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">Entreprise</label>
                  <input 
                    type="text" 
                    id="company" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#007BFF] focus:border-transparent outline-none transition-all" 
                    placeholder="Nom de votre entreprise"
                  />
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Sujet</label>
                  <select 
                    id="subject" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#007BFF] focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option value="demo">Demande de démonstration</option>
                    <option value="pricing">Information sur les prix</option>
                    <option value="technical">Support technique</option>
                    <option value="partnership">Proposition de partenariat</option>
                    <option value="other">Autre demande</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea 
                    id="message" 
                    rows={5} 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#007BFF] focus:border-transparent outline-none transition-all" 
                    placeholder="Comment pouvons-nous vous aider ?"
                  ></textarea>
                </div>
                
                <div className="flex items-center">
                  <input type="checkbox" id="consent" className="w-4 h-4 text-[#007BFF] border-gray-300 rounded focus:ring-[#007BFF]" />
                  <label htmlFor="consent" className="ml-2 block text-sm text-gray-700">
                    J'accepte de recevoir des communications commerciales de la part de DevIA
                  </label>
                </div>
                
                <div>
                  <motion.button 
                    type="submit" 
                    className="px-8 py-4 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white font-medium rounded-full shadow-md w-full"
                    whileHover={{ scale: 1.02, boxShadow: "0 10px 15px -3px rgba(0, 123, 255, 0.2), 0 4px 6px -2px rgba(0, 123, 255, 0.1)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Envoyer le message
                  </motion.button>
                </div>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
