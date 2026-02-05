export interface Destination {
  id: string;
  title: string;
  era: string;
  description: string;
  price: string;
  imageUrl: string;
  features: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export interface BookingData {
  destinationId?: string;
  date: string;
  travelers: number;
  email: string;
}

export enum ModalType {
  NONE,
  BOOKING,
  DETAILS
}