import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaMapMarkerAlt, FaUtensils, FaCalendarAlt } from 'react-icons/fa';

const SearchHero: React.FC = () => {
  const [searchLocation, setSearchLocation] = useState('');
  const [searchCuisine, setSearchCuisine] = useState('');
  const [searchGuests, setSearchGuests] = useState('2');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Pour la démo, on ne fait rien ici
    console.log({ searchLocation, searchCuisine, searchGuests });
  };

  // Animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.2
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <div className="relative h-full flex items-center">
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.h1 
            variants={itemVariants}
            className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg"
          >
            Découvrez les <span className="text-[#E60023]">meilleurs restaurants</span> près de chez vous
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-white mb-8 drop-shadow-md"
          >
            Réservez une table facilement et vivez une expérience culinaire exceptionnelle
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="bg-white rounded-xl shadow-xl p-4 md:p-6"
          >
            <form onSubmit={handleSearch}>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <FaMapMarkerAlt />
                  </div>
                  <input
                    type="text"
                    placeholder="Ville ou code postal"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="w-full pl-10 pr-3 py-3 rounded-lg border border-gray-200 focus:border-[#E60023] focus:ring focus:ring-red-100 focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <FaUtensils />
                  </div>
                  <select
                    value={searchCuisine}
                    onChange={(e) => setSearchCuisine(e.target.value)}
                    className="w-full pl-10 pr-3 py-3 rounded-lg border border-gray-200 focus:border-[#E60023] focus:ring focus:ring-red-100 focus:outline-none appearance-none"
                  >
                    <option value="">Tous les types de cuisine</option>
                    <option value="française">Cuisine Française</option>
                    <option value="italienne">Cuisine Italienne</option>
                    <option value="japonaise">Cuisine Japonaise</option>
                    <option value="indienne">Cuisine Indienne</option>
                    <option value="libanaise">Cuisine Libanaise</option>
                  </select>
                </div>

                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <FaCalendarAlt />
                  </div>
                  <select
                    value={searchGuests}
                    onChange={(e) => setSearchGuests(e.target.value)}
                    className="w-full pl-10 pr-3 py-3 rounded-lg border border-gray-200 focus:border-[#E60023] focus:ring focus:ring-red-100 focus:outline-none appearance-none"
                  >
                    <option value="1">1 personne</option>
                    <option value="2">2 personnes</option>
                    <option value="3">3 personnes</option>
                    <option value="4">4 personnes</option>
                    <option value="5">5 personnes</option>
                    <option value="6+">6+ personnes</option>
                  </select>
                </div>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="w-full flex items-center justify-center bg-[#E60023] hover:bg-red-700 text-white py-3 px-6 rounded-lg font-medium transition-colors duration-300"
                >
                  <FaSearch className="mr-2" />
                  Rechercher
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default SearchHero;
