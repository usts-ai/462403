import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxSectionProps {
  imgSrc: string;
  height?: string;
  children?: React.ReactNode;
  overlayColor?: string;
  overlayOpacity?: number;
  className?: string;
}

const ParallaxSection: React.FC<ParallaxSectionProps> = ({
  imgSrc,
  height = '100vh',
  children,
  overlayColor = "#000",
  overlayOpacity = 0.5,
  className = ""
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.6]);

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={{ height }}
    >
      <motion.div 
        style={{ 
          y,
          backgroundImage: `url(${imgSrc})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity
        }}
        className="absolute inset-0 w-full h-full"
      />
      <div 
        className="absolute inset-0 w-full h-full"
        style={{ 
          backgroundColor: overlayColor,
          opacity: overlayOpacity
        }}
      />
      <div className="relative z-10 h-full w-full">
        {children}
      </div>
    </motion.div>
  );
};

export default ParallaxSection;
