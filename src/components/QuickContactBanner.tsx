import React from 'react';
import { GYM_CONTACTS } from '../data/gymData';
import { GymGraphicAsset } from './GymGraphicAsset';
import { MessageCircle, Phone, ArrowRight } from 'lucide-react';

interface QuickContactBannerProps {
  onOpenConsultation: () => void;
}

export const QuickContactBanner: React.FC<QuickContactBannerProps> = ({ onOpenConsultation }) => {
  return (
    <section className="relative py-24 overflow-hidden bg-[#070707] border-b border-[#222222]">
      
      {/* Background Graphic with dark overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <GymGraphicAsset type="hero" className="w-full h-full" alt="Olympia Gym DS" />
      </div>

      {/* Dramatic Copper Radial Spotlight */}
      <div className="absolute inset-0 bg-radial-copper pointer-events-none opacity-70" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Eyebrow */}
        <span className="inline-block text-xs font-heading font-bold tracking-[0.25em] text-[#E89455] uppercase mb-4">
          IL PRIMO PASSO DIPENDE DA TE.
        </span>

        {/* Big Headline */}
        <h2 className="text-4xl sm:text-6xl font-heading font-bold text-white uppercase tracking-tight leading-[1.0] mb-6">
          PRONTO A INIZIARE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E89455] to-[#FF6A1A]">
            LA TUA TRASFORMAZIONE?
          </span>
        </h2>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-[#B7B7B7] max-w-2xl mx-auto leading-relaxed mb-10">
          Non rimandare ancora. Prenota il tuo colloquio diagnostico iniziale o scrivici direttamente su WhatsApp per concordare orari e percorsi.
        </p>

        {/* CTA Pair */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={GYM_CONTACTS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-heading font-bold tracking-wider text-white bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] rounded hover:brightness-110 shadow-[0_0_25px_rgba(197,106,50,0.4)] transition-all cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 text-[#25D366]" />
            <span>SCRIVICI SU WHATSAPP</span>
          </a>

          <a
            href={GYM_CONTACTS.phoneTel}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-heading font-semibold tracking-wider text-white bg-[#161616] border border-[#C56A32]/40 rounded hover:bg-[#C56A32]/15 hover:border-[#FF6A1A] transition-all"
          >
            <Phone className="w-4 h-4 text-[#E89455]" />
            <span>CHIAMACI · {GYM_CONTACTS.phoneFormatted}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
