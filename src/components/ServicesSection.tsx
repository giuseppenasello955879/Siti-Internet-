import React, { useState } from 'react';
import { SERVICES_DATA, ServiceItem, GYM_CONTACTS } from '../data/gymData';
import { GymGraphicAsset } from './GymGraphicAsset';
import { ArrowRight, Check, MessageCircle, Info } from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  return (
    <section id="servizi" className="py-24 bg-[#080808] relative border-b border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-heading font-bold tracking-[0.2em] text-[#E89455] uppercase block mb-3">
              I NOSTRI PERCORSI
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold tracking-tight text-white uppercase leading-[1.05]">
              SERVIZI DEDICATI ALLA <br />
              <span className="text-[#E89455]">TUA TRASFORMAZIONE FISICA</span>
            </h2>
          </div>
          <p className="text-sm text-[#A0A0A0] max-w-md font-normal leading-relaxed">
            Dalle sessioni private 1-to-1 in studio ai protocolli avanzati di ipertrofia e dimagrimento. Scegli il percorso più adatto alle tue esigenze.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service, index) => {
            const isFeatured = index === 0; // 1-to-1 Personal Training featured
            return (
              <div
                key={service.id}
                className={`group rounded-lg overflow-hidden bg-[#121212] border transition-all duration-300 flex flex-col justify-between ${
                  isFeatured 
                    ? 'border-[#C56A32] shadow-[0_0_25px_rgba(197,106,50,0.18)] lg:col-span-1' 
                    : 'border-[#222222] hover:border-[#C56A32]/60 hover:shadow-xl'
                }`}
              >
                <div>
                  {/* Card Visual Header */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1A1A1A]">
                    <GymGraphicAsset 
                      type={`service-${service.id.split('-')[0]}` as any} 
                      className="w-full h-full group-hover:scale-105 transition-transform duration-500" 
                      alt={service.title} 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent pointer-events-none" />
                    
                    {isFeatured && (
                      <div className="absolute top-3 left-3 bg-[#C56A32] text-white px-2.5 py-1 text-[10px] font-heading font-bold tracking-widest uppercase">
                        PERCORSO PIÙ RICHIESTO
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <span className="text-[11px] font-mono tracking-wider text-[#E89455] uppercase block mb-1">
                      {service.subtitle}
                    </span>
                    <h3 className="text-xl font-heading font-bold text-white tracking-wide uppercase mb-3 group-hover:text-[#E89455] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-[#B0B0B0] leading-relaxed line-clamp-3 mb-5">
                      {service.description}
                    </p>

                    {/* Quick 2-benefit preview */}
                    <div className="space-y-1.5 pt-3 border-t border-[#1C1C1C]">
                      {service.benefits.slice(0, 2).map((benefit, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-[#CCCCCC]">
                          <Check className="w-3.5 h-3.5 text-[#E89455] shrink-0" />
                          <span className="truncate">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="p-6 pt-0 flex items-center gap-2">
                  <a
                    href={`https://wa.me/${GYM_CONTACTS.whatsappNumber}?text=Ciao%20Denj%2C%20vorrei%20ricevere%20maggiori%20informazioni%20sul%20servizio%20di%20${encodeURIComponent(service.title)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded text-xs font-heading font-bold tracking-wider text-white bg-[#1A1A1A] border border-[#C56A32]/40 hover:bg-[#C56A32] hover:border-[#C56A32] transition-all"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>INFORMAZIONI</span>
                  </a>

                  <button
                    onClick={() => setActiveModalService(service)}
                    className="p-2.5 rounded bg-[#181818] border border-[#2A2A2A] text-[#888] hover:text-white hover:border-[#555] transition-colors cursor-pointer"
                    title="Dettagli servizio"
                    aria-label={`Dettagli ${service.title}`}
                  >
                    <Info className="w-4 h-4" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Service Detail Modal */}
      {activeModalService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-[#141414] border border-[#C56A32]/60 rounded-lg max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setActiveModalService(null)}
              className="absolute top-4 right-4 text-[#888] hover:text-white text-lg p-1"
            >
              ✕
            </button>

            <span className="text-xs font-mono tracking-widest text-[#E89455] uppercase block mb-1">
              {activeModalService.subtitle}
            </span>
            <h3 className="text-2xl font-heading font-bold text-white tracking-wide uppercase mb-4">
              {activeModalService.title}
            </h3>

            <p className="text-sm text-[#CCCCCC] leading-relaxed mb-6">
              {activeModalService.description}
            </p>

            <div className="mb-6">
              <h4 className="text-xs font-heading font-bold text-[#E89455] tracking-wider uppercase mb-3">
                Cosa include il percorso:
              </h4>
              <ul className="space-y-2">
                {activeModalService.benefits.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-[#E0E0E0]">
                    <Check className="w-4 h-4 text-[#FF6A1A] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded bg-[#1C1C1C] border border-[#2A2A2A] mb-6">
              <span className="text-[11px] font-heading font-semibold text-[#888] uppercase block">A chi è rivolto:</span>
              <p className="text-xs text-[#D0D0D0] mt-0.5">{activeModalService.forWho}</p>
            </div>

            <div className="flex gap-3">
              <a
                href={`https://wa.me/${GYM_CONTACTS.whatsappNumber}?text=Ciao%20Denj%2C%20vorrei%20iniziare%20il%20percorso%20di%20${encodeURIComponent(activeModalService.title)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded text-xs font-heading font-bold tracking-wider text-white bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] hover:brightness-110 shadow-lg"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>RICHIEDI QUESTO PERCORSO</span>
              </a>
              <button
                onClick={() => setActiveModalService(null)}
                className="py-3 px-4 rounded text-xs font-semibold text-[#888] bg-[#1E1E1E] hover:text-white"
              >
                Chiudi
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
