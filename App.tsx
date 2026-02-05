import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Destinations } from './components/Destinations';
import { ChatBot } from './components/ChatBot';
import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';
import { Testimonials } from './components/Testimonials';
import { ContactSection } from './components/ContactSection';
import { RecommendationQuiz } from './components/RecommendationQuiz';
import { Destination } from './types';
import { motion } from 'framer-motion';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);

  const handleOpenBooking = (dest: Destination | null = null) => {
    setSelectedDestination(dest);
    setIsModalOpen(true);
  };

  const handleCloseBooking = () => {
    setIsModalOpen(false);
    setSelectedDestination(null);
  };

  const scrollToDestinations = () => {
    const element = document.getElementById('destinations');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-dark-900 text-gray-100 font-sans selection:bg-gold-500/30 selection:text-gold-200">
      <Header onReserve={() => handleOpenBooking(null)} />
      
      <main>
        <Hero onExplore={scrollToDestinations} />
        
        <RecommendationQuiz onBook={handleOpenBooking} />

        <Destinations onSelect={(dest) => handleOpenBooking(dest)} />
        
        {/* Section À Propos */}
        <section id="a-propos" className="py-24 bg-black flex items-center justify-center text-center px-6 border-t border-white/5">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
             <h2 className="text-3xl md:text-4xl font-serif text-gold-500 mb-6">Notre Philosophie</h2>
             <p className="text-gray-400 text-lg leading-relaxed mb-8">
               Depuis notre fondation, nous croyons que le temps est la ressource la plus précieuse. 
               Nos agents temporels veillent à ce que chaque seconde de votre voyage soit un chef-d'œuvre de souvenirs, 
               orchestrant le passé avec la précision du futur.
             </p>
             <div className="flex justify-center gap-12">
               <div>
                 <span className="block text-3xl font-serif text-white mb-1">100%</span>
                 <span className="text-xs uppercase tracking-widest text-gold-500">Sécurité</span>
               </div>
               <div>
                 <span className="block text-3xl font-serif text-white mb-1">2142</span>
                 <span className="text-xs uppercase tracking-widest text-gold-500">Date de Fondation</span>
               </div>
               <div>
                 <span className="block text-3xl font-serif text-white mb-1">35+</span>
                 <span className="text-xs uppercase tracking-widest text-gold-500">Époques</span>
               </div>
             </div>
          </motion.div>
        </section>

        <Testimonials />
        <ContactSection />
      </main>

      <Footer />
      <ChatBot />
      
      <BookingModal 
        isOpen={isModalOpen} 
        onClose={handleCloseBooking} 
        selectedDestination={selectedDestination} 
      />
    </div>
  );
}

export default App;