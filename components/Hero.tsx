import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/Button';
import { DESTINATIONS } from '../constants';

interface HeroProps {
  onExplore: () => void;
}

// Only use the Destination images for the hero slideshow
const HERO_IMAGES = DESTINATIONS.map(d => d.imageUrl);

export const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="accueil" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Slideshow */}
      <div className="absolute inset-0 bg-dark-900">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.6, scale: 1 }} // Increased opacity slightly for better visibility of the beautiful images
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${HERO_IMAGES[currentImageIndex]})` }}
          />
        </AnimatePresence>
        
        {/* Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent z-10" />
      </div>

      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h2 className="text-gold-500 uppercase tracking-[0.3em] text-sm mb-4 font-sans font-medium">
            Le luxe intemporel
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-tight drop-shadow-2xl">
            Voyagez à travers <br />
            <span className="italic text-gray-200">l'Histoire</span>
          </h1>
          <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed drop-shadow-lg">
            Échappez au présent. Découvrez les époques les plus fascinantes de l'humanité avec un confort absolu et une discrétion totale.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={onExplore}>
              Choisir votre époque
            </Button>
            <Button variant="outline" size="lg" className="backdrop-blur-sm bg-black/20 border-white/30 text-white hover:bg-white/10 hover:border-gold-500 hover:text-gold-500">
              Voir le film
            </Button>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold-500/50 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-gold-500 to-transparent mx-auto" />
      </motion.div>
    </section>
  );
};