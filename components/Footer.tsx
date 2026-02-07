
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-12">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-gray-100 pb-12">
          <div className="mb-8 md:mb-0">
            <span className="text-2xl font-serif tracking-widest uppercase text-gray-900">
              Altitude 500
            </span>
            <p className="text-gray-400 text-sm mt-2">Votre institut de beauté à Grasse</p>
          </div>
          
          <div className="flex space-x-8 text-sm text-gray-500">
            <a href="#" className="hover:text-sage transition-colors">Accueil</a>
            <a href="#services" className="hover:text-sage transition-colors">Services</a>
            <a href="#avis" className="hover:text-sage transition-colors">Avis</a>
            <a href="#contact" className="hover:text-sage transition-colors">Contact</a>
          </div>
        </div>
        
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} ALTITUDE 500. TOUS DROITS RÉSERVÉS.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-gray-900 transition-colors">Mentions Légales</a>
            <span>•</span>
            <p>DESIGNED BY SENIOR DEV</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
