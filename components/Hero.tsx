
import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=2000" 
          alt="Spa Atmosphere"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/40 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sage/10 text-sage text-xs font-bold uppercase tracking-widest mb-6">
            <Sparkles size={14} />
            <span>Institut de Beauté à Grasse</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-gray-900 leading-tight mb-6">
            L'élégance à <br />
            <span className="italic text-sage">Altitude 500</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-lg leading-relaxed">
            Offrez-vous un moment privilégié. Florence vous accueille dans son cocon zen pour des soins d'exception adaptés à votre bien-être.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <a 
              href="#services" 
              className="flex items-center justify-center space-x-2 bg-sage text-white px-8 py-4 rounded-full font-bold hover:bg-opacity-90 transition-all shadow-xl shadow-sage/20"
            >
              <span>Découvrir nos soins</span>
              <ArrowRight size={18} />
            </a>
            <a 
              href="tel:+33671677610" 
              className="flex items-center justify-center space-x-2 bg-white text-gray-900 px-8 py-4 rounded-full font-bold border border-gray-200 hover:border-sage transition-all shadow-lg"
            >
              <span>Appeler Florence</span>
            </a>
          </div>

          <div className="mt-12 flex items-center space-x-4 text-gray-500 text-sm">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i} 
                  src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                  alt="Client" 
                  className="w-10 h-10 rounded-full border-2 border-white"
                />
              ))}
            </div>
            <p>Plus de 100 avis 5 étoiles sur Google</p>
          </div>
        </div>
      </div>

      {/* Decorative floral element */}
      <div className="absolute bottom-0 right-0 p-8 hidden lg:block opacity-20 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&q=80&w=600" 
          alt="Flowers" 
          className="w-64 h-auto transform rotate-12"
        />
      </div>
    </section>
  );
};

export default Hero;
