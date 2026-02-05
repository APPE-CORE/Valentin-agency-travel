import React from 'react';
import { Clock, Instagram, Twitter, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-16 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-10">
          
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
               <Clock className="text-gold-500" />
               <span className="text-xl font-serif font-bold text-white tracking-wider">
                 TIMETRAVEL <span className="text-gold-500">AGENCY</span>
               </span>
            </div>
            <p className="text-gray-500 text-sm max-w-xs">
              L'art de voyager à travers les époques. <br/>
              Sécurité, luxe et discrétion depuis 2142.
            </p>
          </div>

          <div className="flex gap-8 text-sm uppercase tracking-widest text-gray-400">
            <a href="#" className="hover:text-gold-500 transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-gold-500 transition-colors">Politique de Confidentialité</a>
            <a href="#" className="hover:text-gold-500 transition-colors">Contact</a>
          </div>

          <div className="flex gap-4">
            {[Instagram, Twitter, Facebook].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:text-gold-500 hover:border-gold-500 transition-colors">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-gray-600 text-xs">
          © 2024 TimeTravel Agency. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
};