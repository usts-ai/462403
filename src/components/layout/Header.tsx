import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaUserCircle, FaMapMarkerAlt, FaBars, FaTimes } from 'react-icons/fa';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <motion.header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <motion.div
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <span className={`font-bold text-2xl ${isScrolled ? 'text-[#E60023]' : 'text-white'}`}>
              GastroFinder
            </span>
          </motion.div>
          
          <div className="hidden md:flex items-center space-x-6">
            <motion.div 
              className={`${isScrolled ? 'bg-gray-100' : 'bg-white bg-opacity-20'} rounded-full px-4 py-2 flex items-center w-80`}
              whileHover={{ scale: 1.02 }}
            >
              <FaSearch className={`${isScrolled ? 'text-gray-500' : 'text-white'} mr-2`} />
              <input 
                type="text" 
                placeholder="Rechercher un restaurant..."
                className="bg-transparent outline-none w-full"
              />
            </motion.div>
            
            <nav>
              <ul className="flex space-x-8">
                {['Restaurants', 'Cuisine', 'Événements', 'À propos'].map((item, index) => (
                  <motion.li 
                    key={index}
                    whileHover={{ y: -2 }}
                    className={`font-medium ${isScrolled ? 'text-gray-800' : 'text-white'}`}
                  >
                    <a href="#" className="relative group">
                      {item}
                      <motion.span 
                        className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E60023] group-hover:w-full transition-all duration-300"
                        whileHover={{ width: '100%' }}
                      />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            
            <motion.div 
              className={`p-2 rounded-full ${isScrolled ? 'bg-[#E60023] text-white' : 'bg-white text-[#E60023]'}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaUserCircle size={20} />
            </motion.div>
          </div>

          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 ${isScrolled ? 'text-[#E60023]' : 'text-white'}`}
            >
              {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white shadow-lg"
          >
            <div className="container mx-auto px-4 py-4">
              <div className="mb-4">
                <div className="bg-gray-100 rounded-full px-4 py-2 flex items-center">
                  <FaSearch className="text-gray-500 mr-2" />
                  <input 
                    type="text" 
                    placeholder="Rechercher un restaurant..."
                    className="bg-transparent outline-none w-full"
                  />
                </div>
              </div>

              <nav>
                <ul className="space-y-4">
                  {['Restaurants', 'Cuisine', 'Événements', 'À propos'].map((item, index) => (
                    <motion.li 
                      key={index}
                      whileTap={{ scale: 0.98 }}
                      className="font-medium text-gray-800 border-b border-gray-200 pb-2"
                    >
                      <a href="#">{item}</a>
                    </motion.li>
                  ))}
                  <motion.li 
                    whileTap={{ scale: 0.98 }}
                    className="font-medium text-[#E60023] pt-2 flex items-center"
                  >
                    <FaUserCircle size={20} className="mr-2" />
                    <a href="#">Mon Compte</a>
                  </motion.li>
                </ul>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
