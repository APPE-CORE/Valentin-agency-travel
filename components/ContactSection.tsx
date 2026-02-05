import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { Button } from './ui/Button';

export const ContactSection: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      setFormState({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">Commencez Votre Voyage</h2>
            <p className="text-gray-400 mb-10 leading-relaxed max-w-md">
              Nos concierges sont à votre disposition pour concevoir votre itinéraire temporel sur mesure. Discrétion assurée.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded bg-dark-800 flex items-center justify-center text-gold-500 shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Siège Social</h4>
                  <p className="text-gray-500 text-sm">Quartier du Temps, Paris<br/>75001, France (2142)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded bg-dark-800 flex items-center justify-center text-gold-500 shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Téléphone Sécurisé</h4>
                  <p className="text-gray-500 text-sm">+33 1 42 99 00 00</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded bg-dark-800 flex items-center justify-center text-gold-500 shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Email</h4>
                  <p className="text-gray-500 text-sm">concierge@timetravel.agency</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-dark-900 p-8 md:p-10 border border-white/5 shadow-2xl shadow-gold-500/5 relative"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gold-500/80">Votre Nom</label>
                <input 
                  type="text" 
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  className="w-full bg-dark-800 border border-gray-700 focus:border-gold-500 text-white px-4 py-3 outline-none transition-colors"
                  placeholder="Ex: Alexander H. Wells"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gold-500/80">Email</label>
                <input 
                  type="email" 
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  className="w-full bg-dark-800 border border-gray-700 focus:border-gold-500 text-white px-4 py-3 outline-none transition-colors"
                  placeholder="nom@exemple.com"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gold-500/80">Message</label>
                <textarea 
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  className="w-full bg-dark-800 border border-gray-700 focus:border-gold-500 text-white px-4 py-3 outline-none transition-colors resize-none"
                  placeholder="Parlez-nous de vos rêves temporels..."
                />
              </div>

              <Button type="submit" className="w-full justify-between group" disabled={isSent}>
                {isSent ? "Message Envoyé" : "Envoyer la demande"}
                {!isSent && <Send size={16} className="group-hover:translate-x-1 transition-transform" />}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};