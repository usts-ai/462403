import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaFilter, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { cuisineTypes } from '../../data/restaurants';

interface FilterSectionProps {
  onFilterChange?: (filters: any) => void;
}

const FilterSection: React.FC<FilterSectionProps> = ({ onFilterChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number[]>([]);
  const [rating, setRating] = useState<number | null>(null);

  const handleCuisineToggle = (cuisine: string) => {
    if (selectedCuisines.includes(cuisine)) {
      setSelectedCuisines(selectedCuisines.filter(item => item !== cuisine));
    } else {
      setSelectedCuisines([...selectedCuisines, cuisine]);
    }
  };

  const handlePriceToggle = (price: number) => {
    if (priceRange.includes(price)) {
      setPriceRange(priceRange.filter(item => item !== price));
    } else {
      setPriceRange([...priceRange, price]);
    }
  };

  const handleRatingChange = (value: number) => {
    setRating(value === rating ? null : value);
  };

  const handleApplyFilters = () => {
    if (onFilterChange) {
      onFilterChange({
        cuisines: selectedCuisines,
        priceRange,
        rating
      });
    }
  };

  const handleResetFilters = () => {
    setSelectedCuisines([]);
    setPriceRange([]);
    setRating(null);
    
    if (onFilterChange) {
      onFilterChange({
        cuisines: [],
        priceRange: [],
        rating: null
      });
    }
  };

  const containerVariants = {
    collapsed: { height: "60px", overflow: "hidden" },
    expanded: { height: "auto", overflow: "visible" }
  };

  return (
    <motion.div
      initial="collapsed"
      animate={isExpanded ? "expanded" : "collapsed"}
      variants={containerVariants}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="bg-white rounded-xl shadow-md mb-8"
    >
      {/* Header avec bouton d'expansion */}
      <div 
        className="p-4 flex justify-between items-center cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center">
          <FaFilter className="text-[#E60023] mr-2" />
          <h2 className="font-semibold text-lg">Filtrer les restaurants</h2>
          
          {(selectedCuisines.length > 0 || priceRange.length > 0 || rating !== null) && (
            <div className="ml-3 bg-[#E60023] text-white text-xs font-bold px-2 py-1 rounded-full">
              {selectedCuisines.length + priceRange.length + (rating !== null ? 1 : 0)}
            </div>
          )}
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
        </motion.div>
      </div>

      {/* Contenu du filtre */}
      <div className="px-4 pb-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Type de cuisine */}
          <div>
            <h3 className="font-medium mb-3 text-gray-700">Type de cuisine</h3>
            <div className="grid grid-cols-2 gap-2">
              {cuisineTypes.slice(0, 8).map((cuisine) => (
                <motion.div
                  key={cuisine}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCuisineToggle(cuisine)}
                  className={`px-3 py-2 rounded-full text-sm cursor-pointer transition-colors ${
                    selectedCuisines.includes(cuisine)
                      ? 'bg-[#E60023] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cuisine}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Prix */}
          <div>
            <h3 className="font-medium mb-3 text-gray-700">Gamme de prix</h3>
            <div className="flex space-x-2">
              {[1, 2, 3].map((price) => (
                <motion.div
                  key={price}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handlePriceToggle(price)}
                  className={`flex-1 px-3 py-2 rounded-full text-sm text-center cursor-pointer transition-colors ${
                    priceRange.includes(price)
                      ? 'bg-[#E60023] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {'€'.repeat(price)}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Notation */}
          <div>
            <h3 className="font-medium mb-3 text-gray-700">Notation minimale</h3>
            <div className="flex space-x-2">
              {[3, 4, 4.5].map((value) => (
                <motion.div
                  key={value}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleRatingChange(value)}
                  className={`flex-1 px-3 py-2 rounded-full text-sm text-center cursor-pointer transition-colors ${
                    rating === value
                      ? 'bg-[#E60023] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {value}+ ★
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Boutons d'action */}
        <div className="flex justify-end mt-6 space-x-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleResetFilters}
            className="px-4 py-2 border border-gray-300 rounded-full text-gray-700 hover:bg-gray-50"
          >
            Réinitialiser
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleApplyFilters}
            className="px-4 py-2 bg-[#E60023] text-white rounded-full hover:bg-red-700"
          >
            Appliquer les filtres
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default FilterSection;
