
import { Service, Review } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Soin Visage',
    description: 'Des rituels de soin adaptés à votre type de peau pour un éclat instantané.',
    category: 'visage',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Soin Corps',
    description: 'Massages et gommages pour une détente absolue et une peau de soie.',
    category: 'corps',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Épilation Femme & Homme',
    description: 'Une épilation tout en douceur, soignée et professionnelle.',
    category: 'epilation',
    image: 'https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    title: 'Mains & Pieds',
    description: 'Soin complet pour la beauté de vos extrémités.',
    category: 'mains-pieds',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '5',
    title: 'Pose Semi-Permanent',
    description: 'Une tenue irréprochable et une brillance éclatante pour vos ongles pendant plusieurs semaines.',
    category: 'ongles',
    image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '6',
    title: 'Forfait Visage & Corps',
    description: "L'expérience de bien-être ultime combinant nos meilleurs soins pour une relaxation totale.",
    category: 'corps',
    image: 'https://images.unsplash.com/photo-1614859324967-bdf471b40246?auto=format&fit=crop&q=80&w=800'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Sandra Albert',
    text: "Super moment chez une esthéticienne magique. On m'a offert un bon pour un soin du visage chez Florence super accueillante. Un endroit très reposant avec un bon café en terrasse avant de me faire le soin avec une musique zen.",
    rating: 5,
    date: 'Janvier 2026',
    reply: 'Ce fut un plaisir pour moi. Cordialement Florence.'
  },
  {
    id: 'r2',
    author: 'Lara PASCUTTO',
    isLocalGuide: true,
    text: "J’ai passé un moment merveilleux chez Florence à Grasse ! Le soin du visage était exceptionnel, réalisé avec douceur et professionnalisme, dans un cadre apaisant et chaleureux. Je recommande vivement ! 💆‍♀️✨",
    rating: 5,
    date: 'Octobre 2025',
    reply: 'Merci pour votre visite ce fut un plaisir pour moi. Florence.'
  },
  {
    id: 'r3',
    author: 'Armelle Duroyon',
    text: "Quel agréable endroit un super accueil un travail fait par passion et professionnalisme merci beaucoup.",
    rating: 5,
    date: 'Décembre 2025',
    reply: 'Merci pour votre avis bonne année 2026 cordialement Florence.'
  },
  {
    id: 'r4',
    author: 'Sandrine Crommelinck',
    isLocalGuide: true,
    text: "Je suis allée dans cet institut pour une épilation des sourcils. Épilation tout en douceur et très soignée. Salon très beau, cabine très propre, tout est pensé pour un moment agréable.",
    rating: 5,
    date: 'Décembre 2023',
    reply: "Oh merci beaucoup ce fut pour moi une agréable rencontre passez de bonnes fêtes et à bientôt."
  }
];
