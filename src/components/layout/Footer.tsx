import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo et description */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <h2 className="text-2xl font-bold mb-4 flex items-center">
              <span className="text-[#E60023] mr-2">Gastro</span>Finder
            </h2>
            <p className="text-gray-300 mb-6">
              Découvrez les meilleurs restaurants près de chez vous. Réservez facilement et savourez une expérience culinaire exceptionnelle.
            </p>
            <div className="flex space-x-4">
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="bg-gray-800 hover:bg-[#E60023] w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Liens rapides */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <h3 className="text-xl font-bold mb-4 relative">
              Liens Rapides
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-[#E60023]"></span>
            </h3>
            <ul className="space-y-3">
              {["Accueil", "À propos", "Restaurants", "Comment ça marche", "Blog", "Contact"].map((item, index) => (
                <motion.li key={index} whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400 }}>
                  <a href="#" className="text-gray-300 hover:text-white hover:underline transition-colors duration-300">
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Types de cuisine */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <h3 className="text-xl font-bold mb-4 relative">
              Types de Cuisine
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-[#E60023]"></span>
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {["Française", "Italienne", "Japonaise", "Indienne", "Mexicaine", "Libanaise", "Végétarienne", "Fruits de mer"].map((cuisine, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="text-gray-300 hover:text-white hover:underline transition-colors duration-300"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {cuisine}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <h3 className="text-xl font-bold mb-4 relative">
              Contact
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-[#E60023]"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FaMapMarkerAlt className="mt-1 mr-3 text-[#E60023]" />
                <span>23 Avenue des Restaurants, 75001 Paris, France</span>
              </li>
              <li className="flex items-center">
                <FaPhone className="mr-3 text-[#E60023]" />
                <span>+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="mr-3 text-[#E60023]" />
                <span>contact@gastrofinder.fr</span>
              </li>
              <li className="mt-4">
                <motion.button 
                  className="bg-[#E60023] hover:bg-red-700 text-white px-4 py-2 rounded-full transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  S'inscrire à la Newsletter
                </motion.button>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.hr 
          className="border-gray-700 my-8"
          initial={{ width: 0 }}
          whileInView={{ width: '100%' }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} GastroFinder. Tous droits réservés.
          </p>
          <div className="flex space-x-6">
            {["Mentions légales", "Politique de confidentialité", "Conditions d'utilisation", "Cookies"].map((item, index) => (
              <a key={index} href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
