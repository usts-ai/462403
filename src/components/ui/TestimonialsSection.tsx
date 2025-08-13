import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import FadeInWhenVisible from '../animations/FadeInWhenVisible';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  rating: number;
  text: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sophie Martin",
    role: "Foodie Passionnée",
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
    rating: 5,
    text: "GastroFinder a complètement changé ma façon de découvrir de nouveaux restaurants. L'application est intuitive et les recommandations sont toujours excellentes !"
  },
  {
    id: 2,
    name: "Thomas Dubois",
    role: "Chef d'entreprise",
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
    rating: 4,
    text: "J'utilise régulièrement GastroFinder pour mes déjeuners d'affaires. La possibilité de filtrer par type de cuisine et ambiance est particulièrement pratique."
  },
  {
    id: 3,
    name: "Emma Laurent",
    role: "Blogueuse Culinaire",
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg",
    rating: 5,
    text: "En tant que blogueuse culinaire, je suis impressionnée par la qualité des restaurants référencés. La fonction de réservation est simple et efficace."
  }
];

const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 6000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <FadeInWhenVisible>
      <div className="bg-gray-50 py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ce que disent nos utilisateurs</h2>
            <div className="h-1 w-20 bg-[#E60023] mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto relative">
            <div className="absolute -left-8 top-0 text-[#E60023] opacity-20">
              <FaQuoteLeft size={80} />
            </div>
            
            <div className="relative min-h-[300px]">
              <AnimatePresence mode="wait">
                {testimonials.map((testimonial, index) => (
                  index === activeIndex && (
                    <motion.div
                      key={testimonial.id}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.5 }}
                      className="bg-white p-8 rounded-xl shadow-lg text-center"
                    >
                      <div className="flex justify-center">
                        <motion.img 
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-20 h-20 object-cover rounded-full border-4 border-white shadow-md"
                          whileHover={{ scale: 1.1 }}
                        />
                      </div>
                      
                      <div className="flex justify-center my-3">
                        {[...Array(5)].map((_, i) => (
                          <FaStar 
                            key={i} 
                            className={i < testimonial.rating ? "text-yellow-400" : "text-gray-300"} 
                          />
                        ))}
                      </div>
                      
                      <p className="italic text-gray-600 my-6">{testimonial.text}</p>
                      
                      <div>
                        <h4 className="font-bold text-lg">{testimonial.name}</h4>
                        <p className="text-gray-500">{testimonial.role}</p>
                      </div>
                    </motion.div>
                  )
                ))}
              </AnimatePresence>
            </div>
            
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full ${index === activeIndex ? 'bg-[#E60023]' : 'bg-gray-300'}`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </FadeInWhenVisible>
  );
};

export default TestimonialsSection;
