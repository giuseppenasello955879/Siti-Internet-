import React from 'react';
import { GYM_CONTACTS } from '../data/gymData';
import { GymGraphicAsset } from './GymGraphicAsset';
import { MessageCircle, ArrowRight, ShieldCheck, MapPin, Zap } from 'lucide-react';

interface HeroProps {
  onOpenConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation }) => {
  return (
    <section id="home" className="relative min-h-[92vh] lg:min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#080808]">
      
      {/* Visual Carrier Backdrop */}
      <div className="absolute inset-0 z-0">
        <GymGraphicAsset type="hero" className="w-full h-full" alt="Olympia Gym DS Studio" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          
          {/* Eyebrow / Kicker */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#161616]/90 border border-[#C56A32]/40 backdrop-blur-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-[#FF6A1A] animate-pulse" />
            <span className="text-xs font-heading font-semibold tracking-widest text-[#E89455] uppercase">
              OLYMPIA GYM DS · PIAZZA ARMERINA
            </span>
          </div>

          {/* Headline - Big, Condensed, Athletic */}
          <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white uppercase leading-[0.95] text-balance mb-6">
            NON ALLENARTI <br className="hidden sm:inline" />
            SOLTANTO. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E89455] to-[#FF6A1A]">
              TRASFORMATI.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-[#B7B7B7] max-w-2xl font-normal leading-relaxed mb-8">
            Allenamento personalizzato, metodo scientifico e supporto costante per costruire risultati reali, visibili e sostenibili nel tempo.
          </p>

          {/* Dual Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12">
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-heading font-bold tracking-wider text-white bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] rounded shadow-[0_0_30px_rgba(197,106,50,0.4)] hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer"
            >
              <span>INIZIA IL TUO PERCORSO</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={GYM_CONTACTS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-7 py-4 text-sm font-heading font-semibold tracking-wider text-white bg-[#141414]/90 border border-[#C56A32]/50 rounded hover:bg-[#C56A32]/15 hover:border-[#FF6A1A] transition-all"
            >
              <MessageCircle className="w-5 h-5 text-[#25D366]" />
              <span>SCRIVICI SU WHATSAPP</span>
            </a>
          </div>

          {/* Quick Immediate Information Row */}
          <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#E89455] shrink-0" />
              <span className="font-heading font-medium tracking-wider text-[#D4D4D4] uppercase">
                PERSONAL TRAINING
              </span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#E89455] shrink-0" />
              <span className="font-heading font-medium tracking-wider text-[#D4D4D4] uppercase">
                PROGRAMMI SU MISURA
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-[#C56A32]/20 border border-[#C56A32] flex items-center justify-center text-[10px] text-[#E89455] font-bold">
                ✓
              </span>
              <span className="font-heading font-medium tracking-wider text-[#D4D4D4] uppercase">
                RISULTATI REALI
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#FF6A1A] shrink-0" />
              <span className="font-heading font-medium tracking-wider text-[#D4D4D4] uppercase">
                PIAZZA ARMERINA
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Decorative Bottom Shadow Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#080808] to-transparent pointer-events-none" />
    </section>
  );
};
