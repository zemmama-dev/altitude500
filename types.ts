
export interface Service {
  id: string;
  title: string;
  description: string;
  category: 'visage' | 'corps' | 'mains-pieds' | 'epilation' | 'ongles';
  image: string;
}

export interface Review {
  id: string;
  author: string;
  text: string;
  rating: number;
  date: string;
  reply?: string;
  isLocalGuide?: boolean;
}
