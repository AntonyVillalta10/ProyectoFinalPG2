export interface User {
  id: string;
  email: string;
  name: string;
  role: 'guest' | 'member' | 'admin';
  memberSince?: Date;
}

export interface Room {
  id: string;
  number: string;
  type: 'Básica' | 'VIP' | 'PREMIUM';
  capacity: number;
  pricePerNight: number;
  amenities: string[];
  isOccupied: boolean;
  imageUrl: string;
  description: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: 'Comidas' | 'Bebidas' | 'Postres';
  price: number;
  description: string;
  imageUrl: string;
  available: boolean;
}

export interface Reservation {
  id: string;
  userId: string;
  roomId: string;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  specialRequests?: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  message: string;
  timestamp: Date;
  isAdmin: boolean;
}

export interface Sale {
  id: string;
  type: 'room' | 'food';
  amount: number;
  date: Date;
  description: string;
}