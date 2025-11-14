
export interface Service {
  name: string;
  description: string;
  duration: string; 
  price: number;
  emoji: string;
}

export interface Review {
  name: string;
  rating: number; // 1-5
  text: string;
  status: string;
  date: string;
}

export interface Offer {
  title: string;
  description: string;
  code: string;
  usesLeft: number;
  expiryDate: string;
}

export interface ChatMessage {
    sender: 'user' | 'bot';
    text: string;
}