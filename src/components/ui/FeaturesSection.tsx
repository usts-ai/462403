import React from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaCalendarAlt, FaStar, FaUtensils } from 'react-icons/fa';
import FadeInWhenVisible from '../animations/FadeInWhenVisible';

interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
}

const features: Feature[] = [
  {
    icon: FaSearch,
    title: "Recherche personnalisée",
    description: "Trouvez facilement le restaurant parfait grâce à nos filtres détaillés : cuisine, localisation, budget et ambiance.",
    color: "bg-blue-500"
  },
  {
    icon: FaCalendarAlt,
    title: "Réservation en ligne",
    description: "Réservez votre table en quelques clics et recevez une confirmation instantanée, sans appel téléphonique.",
    color: "bg-[#E60023]"
  },
  {
    icon: FaStar,
    title: "Avis vérifiés",
    description: "Consultez les évaluations authentiques d'autres clients pour faire le meilleur choix pour votre repas.",
    color: "bg-amber-500"
  },
  {
    icon: FaUtensils,
    title: "Menus à jour",
    description: "Découvrez les menus complets, les plats du jour et les spécialités avant même de vous déplacer.",
    color: "bg-green-500"
  }
];

const FeaturesSection: React.FC = () => {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="container mx-auto">
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Comment ça fonctionne</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              GastroFinder simplifie votre expérience de recherche et de réservation de restaurants avec des fonctionnalités intuitives.
            </p>
            <div className="h-1 w-20 bg-[#E60023] mx-auto mt-6"></div>
          </div>
        </FadeInWhenVisible>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FadeInWhenVisible key={index} delay={index * 0.1}>
              <motion.div 
                className="bg-white p-6 rounded-xl shadow-lg h-full"
                whileHover={{ y: -10, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)' }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className={`${feature.color} w-16 h-16 rounded-full flex items-center justify-center text-white mb-6`}
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 10 }}
                >
                  <feature.icon size={24} />
                </motion.div>
                
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            </FadeInWhenVisible>
          ))}
        </div>

        <FadeInWhenVisible delay={0.4}>
          <div className="text-center mt-16">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-[#E60023] text-white rounded-full hover:bg-red-700 transition-colors duration-300 font-medium"
            >
              Découvrir nos restaurants
            </motion.button>
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
};

export default FeaturesSection;
