
export interface Service {
  id: string;
  name: string;
  duration: string;
  price: string;
  description: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  priceRange: string;
  services: Service[];
}

export interface Artist {
  id: string;
  name: string;
  role: string;
  specialty: string;
  rating: number;
  experience: string;
  image: string;
}

export type Page = 'home' | 'services' | 'membership' | 'about' | 'contact';

export interface BookingState {
  category: string;
  service: string;
  artist: string;
  date: string;
  time: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
}
