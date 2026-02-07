
import React from 'react';
import { SERVICES } from '../constants';
import { Sparkles } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-soft-gold">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">Nos Prestations</h2>
          <div className="w-24 h-1 bg-sage mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg">
            Découvrez notre gamme complète de soins pour hommes et femmes. 
            Épilations, rituels visage et corps, ou beauté des mains : tout est pensé pour votre relaxation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-sage bg-sage/10 px-3 py-1 rounded-full">
                    {service.category}
                  </span>
                  <Sparkles size={16} className="text-sage opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-2xl font-serif text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <button className="text-sm font-bold text-sage border-b-2 border-sage/0 hover:border-sage transition-all">
                  En savoir plus
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-gray-500 italic">"Offrez-vous ou à offrir un moment privilégié"</p>
        </div>
      </div>
    </section>
  );
};

export default Services;
