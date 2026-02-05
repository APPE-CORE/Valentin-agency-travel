import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    name: "Baronne de V.",
    role: "Cliente Platinum",
    era: "Versailles, 1783",
    quote: "Le bal masqué de Marie-Antoinette était d'une splendeur inimaginable. La discrétion de l'agence a rendu cette soirée inoubliable.",
    rating: 5
  },
  {
    id: 2,
    name: "James H.",
    role: "Explorateur",
    era: "Jurassique Supérieur",
    quote: "Voir un Brachiosaure de ses propres yeux change la perception de notre existence. La sécurité était absolue, l'émotion pure.",
    rating: 5
  },
  {
    id: 3,
    name: "Elena S.",
    role: "Historienne d'Art",
    era: "Florence, 1504",
    quote: "Observer Michel-Ange sculpter le David... Je n'ai pas de mots. C'est l'expérience culturelle ultime pour tout passionné.",
    rating: 5
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="temoignages" className="py-24 bg-dark-800 relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold-500 text-xs uppercase tracking-widest font-bold mb-2 block">Livre d'Or</span>
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">Échos du Temps</h2>
          <div className="w-16 h-[1px] bg-gold-500 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-dark-900 border border-white/5 p-8 relative group hover:border-gold-500/30 transition-colors"
            >
              <Quote className="absolute top-6 right-6 text-gold-500/20 w-8 h-8 group-hover:text-gold-500/40 transition-colors" />
              
              <div className="flex gap-1 mb-6 text-gold-500">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>

              <p className="text-gray-300 font-serif italic mb-6 leading-relaxed">
                "{review.quote}"
              </p>

              <div className="flex items-center gap-4 border-t border-white/10 pt-4">
                <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center text-gold-500 font-serif font-bold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm">{review.name}</h4>
                  <p className="text-gold-500 text-xs uppercase tracking-wider">{review.era}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};