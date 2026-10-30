import React from 'react';
import { GymGraphicAsset } from './GymGraphicAsset';
import { CheckCircle2, Target, BarChart2, Award } from 'lucide-react';

export const IntroSection: React.FC = () => {
  return (
    <section id="chi-siamo" className="py-24 bg-[#080808] relative border-b border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Visual Column */}
          <div className="lg:col-span-5 order-2 lg:order-1 relative">
            <div className="relative rounded-lg overflow-hidden border border-[#262626] group shadow-2xl">
              <div className="aspect-[4/3] w-full">
                <GymGraphicAsset type="weights" className="w-full h-full" alt="Olympia Gym DS Sala Attrezzata" />
              </div>

              {/* Floating Bronze Trust Stamp */}
              <div className="absolute -bottom-1 -right-1 bg-[#161616]/95 border-t border-l border-[#C56A32]/60 p-4 rounded-tl-lg backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-[#C56A32]/10 border border-[#C56A32] flex items-center justify-center text-[#E89455]">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xl font-heading font-bold text-white leading-none">100%</div>
                    <div className="text-[11px] font-sans text-[#A0A0A0] uppercase tracking-wider mt-0.5">Programmi Personalizzati</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle copper accent glow */}
            <div className="absolute -inset-4 bg-[#C56A32]/10 rounded-2xl filter blur-2xl -z-10" />
          </div>

          {/* Right Text Content Column */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            
            {/* Eyebrow */}
            <div className="text-xs font-heading font-bold tracking-[0.2em] text-[#E89455] uppercase mb-3">
              OLYMPIA GYM DS · FILOSOFIA
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold tracking-tight text-white uppercase leading-[1.05] mb-6">
              NON UNA SEMPLICE PALESTRA. <br />
              <span className="text-[#E89455]">UN PERCORSO COSTRUITO SU DI TE.</span>
            </h2>

            {/* Narrative Prose */}
            <div className="space-y-4 text-base text-[#B7B7B7] leading-relaxed font-normal mb-8">
              <p>
                La maggior parte delle palestre si limita a vendere abbonamenti, consegnare schede standard fotocopiate e lasciare le persone sole tra i macchinari. Il risultato? Frustrazione, perdita di tempo e abbandono dopo poche settimane.
              </p>
              <p>
                <strong className="text-white font-semibold">All&apos;Olympia Gym DS abbiamo rovesciato completamente questo paradigma.</strong> Crediamo che ogni persona possieda leve biomeccaniche, capacità di recupero e obiettivi del tutto unici. Per questo il nostro approccio unisce l&apos;allenamento con i pesi basato sull&apos;evidenza scientifica, una programmazione su misura e un monitoraggio costante dei parametri corporei.
              </p>
            </div>

            {/* 4 Key Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#1F1F1F]">
              <div className="flex items-start gap-3">
                <Target className="w-5 h-5 text-[#FF6A1A] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading text-sm font-bold text-white tracking-wide">ZERO SCHEDE STANDARD</h4>
                  <p className="text-xs text-[#8E8E8E] mt-0.5">Ogni esercizio, carico e ripetizione viene programmato sul tuo biotipo.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <BarChart2 className="w-5 h-5 text-[#E89455] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading text-sm font-bold text-white tracking-wide">MONITORAGGIO METRICO</h4>
                  <p className="text-xs text-[#8E8E8E] mt-0.5">Circonferenze, carichi e composizione corporea verificati periodicamente.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#E89455] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading text-sm font-bold text-white tracking-wide">TECNICA & BIOMECCANICA</h4>
                  <p className="text-xs text-[#8E8E8E] mt-0.5">Controllo minuzioso del movimento per proteggere articolazioni e schiena.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-[#FF6A1A] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading text-sm font-bold text-white tracking-wide">PRESENZA LOCALE FORTE</h4>
                  <p className="text-xs text-[#8E8E8E] mt-0.5">Il punto di riferimento per il fitness ad alte prestazioni a Piazza Armerina.</p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Quantified Metrics Ribbon */}
        <div className="mt-16 pt-10 border-t border-[#1C1C1C] grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-4 rounded bg-[#111111] border border-[#222222]">
            <div className="text-3xl sm:text-4xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-[#E89455]">
              500+
            </div>
            <div className="text-xs font-heading font-medium tracking-widest text-[#888] uppercase mt-1">
              Atleti & Clienti Seguiti
            </div>
          </div>

          <div className="p-4 rounded bg-[#111111] border border-[#222222]">
            <div className="text-3xl sm:text-4xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-[#E89455]">
              1-to-1
            </div>
            <div className="text-xs font-heading font-medium tracking-widest text-[#888] uppercase mt-1">
              Studio Personal Riservato
            </div>
          </div>

          <div className="p-4 rounded bg-[#111111] border border-[#222222]">
            <div className="text-3xl sm:text-4xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-[#E89455]">
              100%
            </div>
            <div className="text-xs font-heading font-medium tracking-widest text-[#888] uppercase mt-1">
              Personalizzazione del Metodo
            </div>
          </div>

          <div className="p-4 rounded bg-[#111111] border border-[#222222]">
            <div className="text-3xl sm:text-4xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-[#FF6A1A]">
              5 / 5
            </div>
            <div className="text-xs font-heading font-medium tracking-widest text-[#888] uppercase mt-1">
              Soddisfazione & Risultati
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
