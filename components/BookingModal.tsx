import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, User, Mail, CheckCircle } from 'lucide-react';
import { Button } from './ui/Button';
import { Destination } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDestination: Destination | null;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, selectedDestination }) => {
  const [formData, setFormData] = useState({
    date: '',
    travelers: 1,
    email: ''
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        setFormData({ date: '', travelers: 1, email: '' });
      }, 2500);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          />
          
          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="fixed z-50 w-full max-w-md bg-dark-800 border border-gold-500/30 shadow-2xl shadow-gold-500/10 p-1"
          >
            <div className="relative bg-dark-900 p-8 border border-white/5">
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-500 hover:text-gold-500 transition-colors"
              >
                <X size={24} />
              </button>

              {!isSuccess ? (
                <>
                  <div className="mb-8 text-center">
                    <h3 className="text-2xl font-serif text-gold-500 mb-2">Réservation</h3>
                    <p className="text-gray-400 text-sm">
                      {selectedDestination ? `Pour : ${selectedDestination.title}` : 'Configurez votre voyage'}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-gold-500/80">Date de départ</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-3 text-gray-500" size={18} />
                        <input 
                          type="date" 
                          required
                          value={formData.date}
                          onChange={(e) => setFormData({...formData, date: e.target.value})}
                          className="w-full bg-dark-800 border border-gray-700 focus:border-gold-500 text-white pl-10 pr-4 py-3 outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-gold-500/80">Voyageurs</label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 text-gray-500" size={18} />
                        <input 
                          type="number" 
                          min="1"
                          max="10"
                          required
                          value={formData.travelers}
                          onChange={(e) => setFormData({...formData, travelers: parseInt(e.target.value)})}
                          className="w-full bg-dark-800 border border-gray-700 focus:border-gold-500 text-white pl-10 pr-4 py-3 outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-gold-500/80">Email de contact</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 text-gray-500" size={18} />
                        <input 
                          type="email" 
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full bg-dark-800 border border-gray-700 focus:border-gold-500 text-white pl-10 pr-4 py-3 outline-none transition-colors"
                          placeholder="client@luxe.com"
                        />
                      </div>
                    </div>

                    <Button type="submit" className="w-full mt-4">
                      Confirmer la demande
                    </Button>
                  </form>
                </>
              ) : (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-16 h-16 rounded-full bg-gold-500/20 flex items-center justify-center text-gold-500"
                  >
                    <CheckCircle size={32} />
                  </motion.div>
                  <h3 className="text-xl font-serif text-white">Demande Reçue</h3>
                  <p className="text-gray-400">Un conseiller temporel vous contactera sous peu.</p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};