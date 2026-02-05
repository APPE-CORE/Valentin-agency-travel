import { Destination } from './types';

export const DESTINATIONS: Destination[] = [
  {
    id: 'paris-1889',
    title: 'Paris, 1889',
    era: 'La Belle Époque',
    description: 'Vivez l\'effervescence de l\'Exposition Universelle. Promenez-vous au pied de la Tour Eiffel fraîchement inaugurée et découvrez le Paris des artistes.',
    price: '12 500 €',
    imageUrl: 'https://images.unsplash.com/photo-1550340499-a6c603072b20?q=80&w=2528&auto=format&fit=crop', // Vintage Paris Architecture
    features: ['Inauguration Tour Eiffel', 'Montmartre Bohème', 'Dîner Gastronomique']
  },
  {
    id: 'cretaceous-65m',
    title: 'Le Crétacé',
    era: '-65 Millions d\'années',
    description: 'Un safari temporel unique. Observez les géants de la préhistoire dans leur habitat naturel avant l\'extinction. Une aventure brute et sauvage.',
    price: '25 000 €',
    imageUrl: 'https://images.unsplash.com/photo-1516999617300-33758b29c533?q=80&w=2348&auto=format&fit=crop', // Volcanic/Primal Landscape to represent the era
    features: ['Safari T-Rex', 'Flore Luxuriante', 'Sécurité Maximale']
  },
  {
    id: 'florence-1504',
    title: 'Florence, 1504',
    era: 'La Renaissance',
    description: 'Rencontrez Michel-Ange et Léonard de Vinci. Plongez au cœur de l\'Italie artistique et assistez à la création des plus grands chefs-d\'œuvre.',
    price: '18 000 €',
    imageUrl: 'https://images.unsplash.com/photo-1529307474719-3d0a417aaf4a?q=80&w=2528&auto=format&fit=crop', // Florence Skyline
    features: ['Atelier de Michel-Ange', 'Architecture Médicis', 'Banquet Toscan']
  }
];

export const INITIAL_CHAT_MESSAGE = "Bonjour. Je suis Chronos, votre concierge temporel. Quelle époque souhaitez-vous explorer aujourd'hui ?";