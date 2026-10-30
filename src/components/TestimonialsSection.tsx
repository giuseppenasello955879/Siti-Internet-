import React, { useState } from 'react';
import { TESTIMONIALS_DATA, GYM_CONTACTS } from '../data/gymData';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? TESTIMONIALS_DATA.length - 1 : prevIndex - 1
    );
  };

  const next = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === TESTIMONIALS_DATA.length - 1 ? 0 : prevIndex + 1
    );
  };

  const current = TESTIMONIALS_DATA[currentIndex];

  return (
    <section className="py-24 bg-[#0B0B0B] relative border-b border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-heading font-bold tracking-[0.25em] text-[#E89455] uppercase block mb-3">
            LE PAROLE DI CHI SI ALLENA CON NOI
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-bold tracking-tight text-white uppercase leading-[1.05] mb-4">
            CHI HA INIZIATO <br />
            <span className="text-[#E89455]">HA GIÀ VISTO LA DIFFERENZA.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A8A8A8] leading-relaxed">
            Storie ed esperienze reali da chi ha scelto di affidarsi alla guida di Denj Settimo a Piazza Armerina.
          </p>
        </div>

        {/* Featured Testimonial Card */}
        <div className="max-w-4xl mx-auto bg-[#141414] border border-[#222222] rounded-xl p-8 sm:p-12 relative shadow-2xl">
          <Quote className="absolute top-6 right-6 w-12 h-12 text-[#C56A32]/20 pointer-events-none" />

          {/* Stars */}
          <div className="flex items-center gap-1.5 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[#FF6A1A] text-[#FF6A1A]" />
            ))}
            <span className="text-xs font-mono text-[#E89455] ml-2 font-bold">5.0 / 5.0</span>
          </div>

          {/* Quote Body */}
          <p className="text-lg sm:text-2xl text-white font-medium leading-relaxed mb-8 italic">
            «{current.quote}»
          </p>

          {/* Author Details & Path */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#222222]">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#1F1F1F] border border-[#C56A32]/40 flex items-center justify-center text-[#E89455] font-heading font-bold text-lg">
                {current.name.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-base font-heading font-bold text-white tracking-wide uppercase">
                    {current.name}
                  </h4>
                  <span className="inline-flex items-center gap-1 text-[10px] text-[#25D366] font-sans font-medium">
                    <CheckCircle className="w-3 h-3" /> Verificato
                  </span>
                </div>
                <div className="text-xs text-[#888]">
                  {current.role} · {current.location}
                </div>
              </div>
            </div>

            <div className="sm:text-right">
              <span className="text-[11px] font-mono text-[#E89455] uppercase block">
                {current.program}
              </span>
              <span className="text-xs text-[#666]">
                {current.duration}
              </span>
            </div>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center justify-between mt-8 pt-4">
            <div className="flex gap-1.5">
              {TESTIMONIALS_DATA.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    currentIndex === idx ? 'w-8 bg-[#FF6A1A]' : 'w-2 bg-[#333]'
                  }`}
                  aria-label={`Vai alla recensione ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                className="p-2.5 rounded-lg bg-[#1C1C1C] border border-[#2D2D2D] text-[#AAA] hover:text-white hover:border-[#C56A32] transition-colors cursor-pointer"
                aria-label="Precedente"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={next}
                className="p-2.5 rounded-lg bg-[#1C1C1C] border border-[#2D2D2D] text-[#AAA] hover:text-white hover:border-[#C56A32] transition-colors cursor-pointer"
                aria-label="Successivo"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
