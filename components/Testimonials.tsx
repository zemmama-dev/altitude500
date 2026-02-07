
import React from 'react';
import { REVIEWS } from '../constants';
import { Star, Quote, MessageCircle } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="avis" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">Ce que nos clients disent</h2>
            <p className="text-gray-600 text-lg">
              Florence met toute sa passion et son professionnalisme au service de votre beauté. 
              Voici quelques témoignages de moments privilégiés à l'institut.
            </p>
          </div>
          <div className="flex items-center space-x-2 bg-soft-gold border border-gray-100 px-6 py-3 rounded-2xl shadow-sm">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={18} className="fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="font-bold text-gray-900">5.0</span>
            <span className="text-gray-400 text-sm">(100+ avis Google)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REVIEWS.map((review) => (
            <div 
              key={review.id} 
              className="bg-soft-gold p-8 md:p-12 rounded-3xl relative border border-gray-50 flex flex-col justify-between"
            >
              <Quote size={40} className="absolute top-8 right-8 text-sage/10" />
              
              <div>
                <div className="flex items-center space-x-1 mb-6">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-gray-700 text-lg leading-relaxed italic mb-8">
                  "{review.text}"
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-sage flex items-center justify-center text-white font-bold text-lg">
                      {review.author[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{review.author}</h4>
                      <p className="text-xs text-gray-500 uppercase tracking-widest">{review.date}</p>
                    </div>
                  </div>
                  {review.isLocalGuide && (
                    <span className="text-[10px] font-bold text-gray-400 border border-gray-200 px-2 py-0.5 rounded">LOCAL GUIDE</span>
                  )}
                </div>

                {review.reply && (
                  <div className="mt-4 p-4 bg-white/50 rounded-xl border-l-4 border-sage">
                    <div className="flex items-center space-x-2 mb-1">
                      <MessageCircle size={14} className="text-sage" />
                      <span className="text-xs font-bold text-sage">Réponse de Florence</span>
                    </div>
                    <p className="text-sm text-gray-600 leading-snug">
                      {review.reply}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="https://www.google.com/search?q=institut+altitude+500+grasse" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block text-gray-400 hover:text-sage transition-colors font-medium underline"
          >
            Voir tous les avis sur Google
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
