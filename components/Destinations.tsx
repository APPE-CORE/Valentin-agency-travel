import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { DESTINATIONS } from '../constants';
import { Destination } from '../types';

interface DestinationsProps {
  onSelect: (dest: Destination) => void;
}

export const Destinations: React.FC<DestinationsProps> = ({ onSelect }) => {
  return (
    <section id="destinations" className="py-24 bg-dark-900 relative">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Nos Destinations Exclusives</h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {DESTINATIONS.map((dest, index) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative h-[500px] w-full overflow-hidden cursor-pointer rounded-sm"
              onClick={() => onSelect(dest)}
            >
              {/* Image Bg */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${dest.imageUrl})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
              
              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end items-start border border-white/10 group-hover:border-gold-500/50 transition-colors duration-500">
                <div className="transform transition-transform duration-500 translate-y-4 group-hover:translate-y-0">
                  <span className="text-gold-500 text-xs uppercase tracking-widest font-bold mb-2 block">
                    {dest.era}
                  </span>
                  <h3 className="text-3xl font-serif text-white mb-2">{dest.title}</h3>
                  <p className="text-gray-300 text-sm mb-4 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {dest.description}
                  </p>
                  
                  <div className="flex justify-between items-center w-full border-t border-white/20 pt-4 mt-2">
                    <span className="text-white font-medium">{dest.price}</span>
                    <span className="flex items-center gap-2 text-gold-500 text-sm uppercase tracking-wider group-hover:translate-x-2 transition-transform">
                      Explorer <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};