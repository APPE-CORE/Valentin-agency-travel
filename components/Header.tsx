import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Clock } from 'lucide-react';
import { Button } from './ui/Button';

interface HeaderProps {
  onReserve: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onReserve }) => {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const navItems = [
    { label: 'Accueil', href: '#accueil' },
    { label: 'Destinations', href: '#destinations' },
    { label: 'À Propos', href: '#a-propos' },
    { label: 'Témoignages', href: '#temoignages' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-dark-900/95 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#accueil" className="flex items-center gap-2 group cursor-pointer">
          <Clock className="text-gold-500 group-hover:rotate-180 transition-transform duration-700" />
          <span className="text-xl font-serif font-bold tracking-wider text-white">
            TIMETRAVEL <span className="text-gold-500">AGENCY</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-sm uppercase tracking-widest text-gray-300 hover:text-gold-500 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <Button size="sm" onClick={onReserve}>
          Réserver
        </Button>
      </div>
    </motion.header>
  );
};