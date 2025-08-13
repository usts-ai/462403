import React from 'react';
import { motion } from 'framer-motion';
import { Restaurant } from '../../data/restaurants';
import { FaStar, FaEuroSign, FaMapMarkerAlt, FaUtensils } from 'react-icons/fa';

interface RestaurantCardProps {
  restaurant: Restaurant;
  index: number;
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant, index }) => {
  // Générer les étoiles de notation
  const renderStars = () => {
    const stars = [];
    const rating = Math.round(restaurant.rating * 2) / 2; // Arrondir à 0.5 près
    
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<FaStar key={i} className="text-yellow-400" />);
      } else if (i - 0.5 === rating) {
        stars.push(<FaStar key={i} className="text-yellow-400 opacity-50" />);
      } else {
        stars.push(<FaStar key={i} className="text-gray-300" />);
      }
    }
    
    return stars;
  };
  
  // Générer les symboles d'euros pour le prix
  const renderPrice = () => {
    const euros = [];
    for (let i = 1; i <= 3; i++) {
      euros.push(
        <FaEuroSign
          key={i}
          className={i <= restaurant.price ? "text-green-600" : "text-gray-300"}
        />
      );
    }
    return euros;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
      className="bg-white rounded-xl overflow-hidden shadow-lg h-full"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={restaurant.image} 
          alt={restaurant.name}
          className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-110"
        />
        {restaurant.featured && (
          <div className="absolute top-0 right-0 bg-[#E60023] text-white px-3 py-1 rounded-bl-lg font-semibold text-sm">
            Populaire
          </div>
        )}
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-xl">{restaurant.name}</h3>
          <div className="flex">
            {renderPrice()}
          </div>
        </div>
        
        <div className="flex items-center mb-3">
          <div className="flex mr-2">
            {renderStars()}
          </div>
          <span className="text-gray-600 text-sm">({restaurant.rating})</span>
        </div>
        
        <div className="flex items-center text-gray-600 text-sm mb-3">
          <FaUtensils className="mr-1" />
          <span>{restaurant.cuisine}</span>
        </div>
        
        <div className="flex items-start text-gray-600 text-sm mb-4">
          <FaMapMarkerAlt className="mr-1 mt-1 flex-shrink-0" />
          <span>{restaurant.address}</span>
        </div>
        
        <p className="text-gray-700 mb-4 line-clamp-2">{restaurant.description}</p>
        
        <div className="pt-2 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">{restaurant.openingHours}</span>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#E60023] text-white py-2 px-4 rounded-full text-sm font-medium"
            >
              Réserver
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RestaurantCard;
