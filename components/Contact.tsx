
import React from 'react';
import { MapPin, Phone, Clock, Coffee, Music, Instagram, Facebook } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-sage text-white relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 italic">Prenez rendez-vous</h2>
            <p className="text-white/80 text-lg mb-12 leading-relaxed">
              L'institut est situé au centre commercial Axe 85 à Grasse. Un accueil chaleureux vous attend, avec terrasse et café, pour débuter votre moment zen.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1 text-white">Notre Adresse</h4>
                  <p className="text-white/70">10 Av. Honoré Lions, 06130 Grasse, France</p>
                  <p className="text-white/50 text-sm mt-1">Situé au Centre Commercial Axe 85</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1 text-white">Téléphone</h4>
                  <a href="tel:+33671677610" className="text-2xl font-bold hover:text-white/80 transition-colors">
                    +33 6 71 67 76 10
                  </a>
                  <p className="text-white/50 text-sm mt-1">Appelez-nous pour réserver votre créneau</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1 text-white">Horaires & Ambiance</h4>
                  <p className="text-white/70">Sur rendez-vous uniquement</p>
                  <div className="flex space-x-4 mt-3">
                    <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-white/40">
                      <Coffee size={14} />
                      <span>Café en terrasse</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-white/40">
                      <Music size={14} />
                      <span>Musique Zen</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-white/10 flex space-x-6">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-[2rem] overflow-hidden shadow-2xl shadow-black/20 p-2">
              <div className="aspect-square bg-gray-100 rounded-[1.5rem] relative overflow-hidden group">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2886.60251147596!2d6.9421115!3d43.6472421!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12cc2714a601968d%3A0xe54c6020c6444855!2s10%20Av.%20Honor%C3%A9%20Lions%2C%2006130%20Grasse%2C%20France!5e0!3m2!1sfr!2sfr!4v1707000000000!5m2!1sfr!2sfr" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale hover:grayscale-0 transition-all duration-500"
                ></iframe>
              </div>
              <div className="absolute -bottom-6 -right-6 p-1 bg-white rounded-3xl shadow-xl hidden sm:block">
                 <img 
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=200" 
                  alt="Florence" 
                  className="w-32 h-32 object-cover rounded-2xl"
                />
                <div className="absolute inset-x-0 bottom-2 text-center">
                  <span className="bg-white/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold text-sage">FLORENCE</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
