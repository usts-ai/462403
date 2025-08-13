import React from 'react';
import { motion } from 'framer-motion';
import { cuisineTypes } from '../../data/restaurants';
import FadeInWhenVisible from '../animations/FadeInWhenVisible';

const cuisineImages: Record<string, string> = {
  'Française': 'https://images.pexels.com/photos/2249063/pexels-photo-2249063.jpeg',
  'Italienne': 'https://images.pexels.com/photos/1527603/pexels-photo-1527603.jpeg',
  'Japonaise': 'https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg',
  'Espagnole': 'https://images.pexels.com/photos/5718071/pexels-photo-5718071.jpeg',
  'Bio': 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
  'Fruits de mer': 'https://images.pexels.com/photos/566345/pexels-photo-566345.jpeg',
  'Indienne': 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg',
  'Libanaise': 'https://images.pexels.com/photos/1161468/pexels-photo-1161468.jpeg',
  'Américaine': 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg',
  'Chinoise': 'https://images.pexels.com/photos/955137/pexels-photo-955137.jpeg',
  'Thaïlandaise': 'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg',
  'Mexicaine': 'https://images.pexels.com/photos/2092507/pexels-photo-2092507.jpeg',
};

const CuisineCategories: React.FC = () => {
  // On sélectionne 6 types de cuisine pour l'affichage
  const displayedCuisines = cuisineTypes.slice(0, 6);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <FadeInWhenVisible>
      <div className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Explorez par type de cuisine</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Découvrez des restaurants classés par type de cuisine et trouvez facilement votre prochain coup de cœur culinaire.
            </p>
            <div className="h-1 w-20 bg-[#E60023] mx-auto mt-6"></div>
          </div>
          
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {displayedCuisines.map((cuisine, index) => (
              <motion.div 
                key={index}
                className="relative overflow-hidden rounded-xl group"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div className="aspect-w-1 aspect-h-1">
                  <img 
                    src={cuisineImages[cuisine] || 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg'} 
                    alt={cuisine} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black opacity-80"></div>
                  <div className="absolute inset-0 flex items-end p-4">
                    <h3 className="text-white font-semibold">{cuisine}</h3>
                  </div>
                  <div className="absolute inset-0 bg-[#E60023] bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <div className="text-center mt-10">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-white border border-[#E60023] text-[#E60023] rounded-full hover:bg-[#E60023] hover:text-white transition-colors duration-300"
            >
              Voir tous les types de cuisine
            </motion.button>
          </div>
        </div>
      </div>
    </FadeInWhenVisible>
  );
};

export default CuisineCategories;
