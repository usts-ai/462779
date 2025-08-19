import React from 'react';
import { motion } from 'framer-motion';
import { Bar, Doughnut, Radar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, RadialLinearScale, PointElement, LineElement, Filler } from 'chart.js';
import { statistiques, donneesGraphique } from '../../data/mockData';
import ScrollReveal from '../animations/ScrollReveal';
import { FaFileAlt, FaClock, FaChartLine, FaCheckCircle } from 'react-icons/fa';

// Enregistrez les composants nécessaires de ChartJS
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler
);

const DemoSection: React.FC = () => {
  return (
    <section id="demo" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold text-[#007BFF] uppercase tracking-wider mb-2">Notre solution en action</h2>
            <h3 className="text-4xl font-bold mb-6">Découvrez la puissance de notre agent intelligent</h3>
            <p className="max-w-2xl mx-auto text-gray-600">
              Visualisez comment notre IA analyse, organise et synthétise les informations pour vous aider à gagner du temps et améliorer vos chances de succès.
            </p>
          </div>
        </ScrollReveal>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <ScrollReveal delay={0.1}>
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-lg"
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-4">
                  <FaFileAlt className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-semibold">Documents analysés</h4>
              </div>
              <p className="text-3xl font-bold text-gray-800">{statistiques.totalDocumentsAnalyses}</p>
              <p className="text-sm text-gray-500 mt-2">+{statistiques.documentsCeMois} ce mois-ci</p>
            </motion.div>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-lg"
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-4">
                  <FaCheckCircle className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-semibold">Taux de réussite</h4>
              </div>
              <p className="text-3xl font-bold text-gray-800">{statistiques.tauxReussite}%</p>
              <p className="text-sm text-gray-500 mt-2">Précision dans l'analyse</p>
            </motion.div>
          </ScrollReveal>
          
          <ScrollReveal delay={0.3}>
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-lg"
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mr-4">
                  <FaClock className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-semibold">Temps d'analyse</h4>
              </div>
              <p className="text-3xl font-bold text-gray-800">{statistiques.tempsAnalyseMoyen} min</p>
              <p className="text-sm text-gray-500 mt-2">Temps moyen par document</p>
            </motion.div>
          </ScrollReveal>
          
          <ScrollReveal delay={0.4}>
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-lg"
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600 mr-4">
                  <FaChartLine className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-semibold">Économie de temps</h4>
              </div>
              <p className="text-3xl font-bold text-gray-800">{statistiques.economieTemps}%</p>
              <p className="text-sm text-gray-500 mt-2">Par rapport au traitement manuel</p>
            </motion.div>
          </ScrollReveal>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <ScrollReveal direction="left">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h4 className="text-xl font-semibold mb-6">Documents analysés par mois</h4>
              <div className="h-80">
                <Bar 
                  data={donneesGraphique.performanceParMois}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                      y: {
                        beginAtZero: true,
                        grid: {
                          display: true,
                          color: 'rgba(0, 0, 0, 0.05)'
                        }
                      },
                      x: {
                        grid: {
                          display: false
                        }
                      }
                    },
                    plugins: {
                      legend: {
                        display: false
                      }
                    }
                  }}
                />
              </div>
            </div>
          </ScrollReveal>
          
          <ScrollReveal direction="right">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h4 className="text-xl font-semibold mb-6">Compétences identifiées</h4>
              <div className="h-80 flex justify-center">
                <Radar
                  data={{
                    labels: donneesGraphique.competencesIdentifiees.labels,
                    datasets: [
                      {
                        label: 'Fréquence (%)',
                        data: donneesGraphique.competencesIdentifiees.datasets[0].data,
                        backgroundColor: 'rgba(123, 31, 162, 0.2)',
                        borderColor: 'rgba(123, 31, 162, 1)',
                        borderWidth: 2,
                        pointBackgroundColor: 'rgba(123, 31, 162, 1)',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: 'rgba(123, 31, 162, 1)'
                      }
                    ]
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                      r: {
                        angleLines: {
                          display: true,
                          color: 'rgba(0, 0, 0, 0.1)'
                        },
                        grid: {
                          color: 'rgba(0, 0, 0, 0.1)'
                        },
                        ticks: {
                          backdropColor: 'transparent',
                          color: 'rgba(0, 0, 0, 0.6)'
                        },
                        suggestedMin: 0,
                        suggestedMax: 100
                      }
                    }
                  }}
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <ScrollReveal className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-lg h-full">
              <h4 className="text-xl font-semibold mb-6">Taux de réussite par type</h4>
              <div className="h-64">
                <Doughnut 
                  data={donneesGraphique.tauxReussiteParType}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'bottom',
                        labels: {
                          font: {
                            size: 11
                          },
                          boxWidth: 12
                        }
                      }
                    }
                  }}
                />
              </div>
            </div>
          </ScrollReveal>
          
          <ScrollReveal className="lg:col-span-2">
            <motion.div 
              className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] p-8 rounded-xl shadow-lg text-white h-full"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <h4 className="text-2xl font-semibold mb-6">Prêt à révolutionner votre approche des appels d'offres ?</h4>
              <p className="mb-6 text-white/90">
                Notre agent intelligent est conçu pour vous faire gagner du temps, réduire les erreurs et augmenter significativement votre taux de succès sur les appels d'offres.
              </p>
              <div className="flex flex-col md:flex-row gap-4 items-center">
                <motion.button 
                  className="px-6 py-3 bg-white text-[#007BFF] font-medium rounded-full shadow-md w-full md:w-auto"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Essayer gratuitement pendant 30 jours
                </motion.button>
                <motion.a 
                  href="#contact" 
                  className="text-white font-medium hover:underline w-full md:w-auto text-center md:text-left"
                  whileHover={{ x: 5 }}
                >
                  Contacter notre équipe →
                </motion.a>
              </div>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;
