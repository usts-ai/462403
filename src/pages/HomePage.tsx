import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import SearchHero from '../components/ui/SearchHero';
import CuisineCategories from '../components/ui/CuisineCategories';
import FeaturesSection from '../components/ui/FeaturesSection';
import TestimonialsSection from '../components/ui/TestimonialsSection';
import FilterSection from '../components/ui/FilterSection';
import { restaurants } from '../data/restaurants';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {/* Hero Section with Search */}
      <div className="relative h-screen">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
          <img 
            src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg"
            alt="Restaurant background" 
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Search Component */}
        <div className="relative z-20 h-full">
          <SearchHero />
        </div>
      </div>

      {/* Main Content */}
      <main>
        {/* Cuisine Categories */}
        <CuisineCategories />
        
        {/* Features Section */}
        <FeaturesSection />
        
        {/* Featured Restaurants */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Restaurants en vedette</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Découvrez notre sélection des meilleurs établissements, plébiscités pour leur cuisine exceptionnelle et leur service attentionné.
              </p>
              <div className="h-1 w-20 bg-[#E60023] mx-auto mt-6"></div>
            </div>
            
            {/* Filter Section */}
            <FilterSection />
            
            {/* Restaurants Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {restaurants.map((restaurant) => (
                <motion.div 
                  key={restaurant.id}
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-xl overflow-hidden shadow-lg"
                >
                  <div className="relative">
                    <img 
                      src={restaurant.image} 
                      alt={restaurant.name}
                      className="w-full h-48 object-cover"
                    />
                    {restaurant.featured && (
                      <div className="absolute top-4 right-4 bg-[#E60023] text-white text-xs font-bold px-2 py-1 rounded-full">
                        Vedette
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                      <div className="flex items-center">
                        <span className="bg-white text-[#E60023] text-sm font-bold px-2 py-1 rounded-full mr-2">
                          {restaurant.rating} ★
                        </span>
                        <span className="text-white text-sm">
                          {'€'.repeat(restaurant.price)}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{restaurant.name}</h3>
                    <p className="text-gray-500 mb-2">{restaurant.cuisine}</p>
                    <p className="text-gray-700 text-sm mb-4 line-clamp-2">
                      {restaurant.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">{restaurant.address.split(',')[0]}</span>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-[#E60023] text-white rounded-full hover:bg-red-700 text-sm"
                      >
                        Réserver
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* View More Button */}
            <div className="text-center mt-10">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-white border border-[#E60023] text-[#E60023] rounded-full hover:bg-[#E60023] hover:text-white transition-colors duration-300"
              >
                Voir plus de restaurants
              </motion.button>
            </div>
          </div>
        </section>
        
        {/* Testimonials */}
        <TestimonialsSection />
        
        {/* CTA Section */}
        <section className="py-16 px-4 bg-[#E60023] text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <img 
              src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg"
              alt="Restaurant background" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="container mx-auto relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Prêt à découvrir votre prochain restaurant préféré ?</h2>
              <p className="text-xl mb-8 opacity-90">
                Rejoignez notre communauté et profitez d'offres exclusives, de recommandations personnalisées et de réservations prioritaires.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-white text-[#E60023] font-medium rounded-full hover:bg-gray-100 transition-colors duration-300"
                >
                  S'inscrire gratuitement
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-transparent border-2 border-white text-white font-medium rounded-full hover:bg-white hover:bg-opacity-20 transition-colors duration-300"
                >
                  En savoir plus
                </motion.button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default HomePage;
