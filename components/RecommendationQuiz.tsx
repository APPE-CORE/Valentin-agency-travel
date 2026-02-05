import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Check, RotateCcw } from 'lucide-react';
import { Button } from './ui/Button';
import { DESTINATIONS } from '../constants';
import { Destination } from '../types';

interface QuizProps {
  onBook: (destination: Destination) => void;
}

const QUESTIONS = [
  {
    id: 1,
    question: "Quel type d'expérience recherchez-vous ?",
    options: [
      { id: 'A', label: "Culturelle et artistique" },
      { id: 'B', label: "Aventure et nature" },
      { id: 'C', label: "Élégance et raffinement" }
    ]
  },
  {
    id: 2,
    question: "Votre période préférée ?",
    options: [
      { id: 'A', label: "Renaissance et classicisme" },
      { id: 'B', label: "Temps anciens et origines" },
      { id: 'C', label: "Histoire moderne (XIXe-XXe)" }
    ]
  },
  {
    id: 3,
    question: "Vous préférez :",
    options: [
      { id: 'A', label: "L'art et l'architecture" },
      { id: 'B', label: "La nature sauvage" },
      { id: 'C', label: "L'effervescence urbaine" }
    ]
  },
  {
    id: 4,
    question: "Votre activité idéale :",
    options: [
      { id: 'A', label: "Explorer des musées" },
      { id: 'B', label: "Observer la faune" },
      { id: 'C', label: "Visiter des monuments" }
    ]
  }
];

export const RecommendationQuiz: React.FC<QuizProps> = ({ onBook }) => {
  const [isStarted, setIsStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<Destination | null>(null);
  const [resultText, setResultText] = useState("");

  const handleStart = () => setIsStarted(true);

  const handleAnswer = (optionId: string) => {
    const newAnswers = [...answers, optionId];
    setAnswers(newAnswers);

    if (currentQuestion < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentQuestion(currentQuestion + 1), 300);
    } else {
      calculateResult(newAnswers);
    }
  };

  const calculateResult = (finalAnswers: string[]) => {
    const counts = { A: 0, B: 0, C: 0 };
    finalAnswers.forEach(a => counts[a as keyof typeof counts]++);

    let destId = 'paris-1889'; // Default / Tie-breaker (C)
    let text = "Vous êtes fait pour le raffinement et l'innovation du XIXe siècle.";

    if (counts.A > counts.B && counts.A > counts.C) {
      destId = 'florence-1504';
      text = "Votre âme d'artiste réclame la beauté de la Renaissance.";
    } else if (counts.B > counts.A && counts.B > counts.C) {
      destId = 'cretaceous-65m';
      text = "L'appel de l'aventure sauvage est plus fort que tout.";
    }

    const destination = DESTINATIONS.find(d => d.id === destId) || DESTINATIONS[0];
    setResult(destination);
    setResultText(text);
  };

  const resetQuiz = () => {
    setIsStarted(false);
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <section className="py-16 bg-dark-800 border-y border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        
        <AnimatePresence mode="wait">
          {!isStarted ? (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold-500/10 text-gold-500 mb-6">
                <Sparkles size={24} />
              </div>
              <h2 className="text-3xl font-serif text-white mb-4">Indécis sur votre époque ?</h2>
              <p className="text-gray-400 mb-8">Laissez notre algorithme "Chrono-Quiz" analyser vos préférences et découvrir la destination temporelle qui correspond à votre âme.</p>
              <Button onClick={handleStart}>
                Lancer le Chrono-Quiz
              </Button>
            </motion.div>
          ) : !result ? (
            <motion.div
              key="question"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-dark-900 border border-gold-500/30 p-8 md:p-12 rounded-sm shadow-2xl relative"
            >
              {/* Progress Bar */}
              <div className="absolute top-0 left-0 h-1 bg-dark-700 w-full">
                <motion.div 
                  className="h-full bg-gold-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentQuestion + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>

              <div className="mb-8 mt-4">
                <span className="text-gold-500 text-xs uppercase tracking-widest font-bold block mb-2">
                  Question {currentQuestion + 1} / {QUESTIONS.length}
                </span>
                <h3 className="text-2xl md:text-3xl font-serif text-white">
                  {QUESTIONS[currentQuestion].question}
                </h3>
              </div>

              <div className="space-y-4">
                {QUESTIONS[currentQuestion].options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleAnswer(option.id)}
                    className="w-full text-left p-4 border border-white/10 hover:border-gold-500 hover:bg-gold-500/5 transition-all group flex justify-between items-center text-gray-300 hover:text-white"
                  >
                    <span>{option.label}</span>
                    <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all text-gold-500" />
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-dark-900 border border-gold-500 p-1 md:p-2 shadow-[0_0_50px_rgba(212,175,55,0.1)]"
            >
              <div className="flex flex-col md:flex-row h-full">
                {/* Image Side */}
                <div className="md:w-1/2 h-64 md:h-auto relative overflow-hidden">
                  <img 
                    src={result.imageUrl} 
                    alt={result.title} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gold-500/20 mix-blend-overlay" />
                </div>

                {/* Content Side */}
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center text-center md:text-left">
                  <span className="text-gold-500 text-xs uppercase tracking-widest font-bold mb-2 block">
                    Votre Destination Idéale
                  </span>
                  <h3 className="text-3xl font-serif text-white mb-4">{result.title}</h3>
                  <p className="text-white italic font-serif text-lg mb-6 leading-relaxed">
                    "{resultText}"
                  </p>
                  <p className="text-gray-400 text-sm mb-8">
                    {result.description}
                  </p>

                  <div className="flex flex-col md:flex-row gap-4">
                    <Button onClick={() => onBook(result)}>
                      Réserver ce voyage
                    </Button>
                    <button 
                      onClick={resetQuiz}
                      className="flex items-center justify-center gap-2 text-gray-500 hover:text-gold-500 transition-colors text-sm uppercase tracking-wider py-3 px-4"
                    >
                      <RotateCcw size={16} /> Recommencer
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};