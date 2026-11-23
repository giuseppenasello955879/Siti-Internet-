import React from 'react';
import { GYM_CONTACTS } from '../data/gymData';
import { MessageCircle, Award, Check, Zap, Sparkles, UserCheck, GraduationCap } from 'lucide-react';

interface CoachSectionProps {
  onOpenConsultation: () => void;
}

export const CoachSection: React.FC<CoachSectionProps> = ({ onOpenConsultation }) => {
  return (
    <section id="personal-training" className="py-24 bg-[#0D0D0D] relative overflow-hidden border-b border-[#1A1A1A]">
      
      {/* Background ambient radial glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C56A32]/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Coach Portrait Photo Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-lg overflow-hidden border-2 border-[#C56A32]/40 bg-[#161616] shadow-2xl group">
              <div className="aspect-[3/4] w-full relative overflow-hidden">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-11-02_at_13.22.30__1__79a5cc80.jpeg"
                  alt="Denj Settimo - Founder & Head Coach Olympia Gym DS"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/25 to-transparent pointer-events-none" />
              </div>

              {/* Floating Name Badge */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#080808] via-[#080808]/95 to-transparent p-6 pt-14">
                <span className="text-xs font-heading font-semibold tracking-widest text-[#E89455] uppercase block mb-1">
                  FOUNDER & HEAD COACH
                </span>
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-wide">
                  DENJ SETTIMO
                </h3>
                <p className="text-xs text-[#C8C8C8] font-sans mt-1">
                  Dott. in Scienze delle Attività Motorie e Sportive · Studio Personal Coaching DS
                </p>
              </div>
            </div>

            {/* Background metallic frame offset */}
            <div className="hidden sm:block absolute -top-3 -left-3 w-full h-full border border-[#C56A32]/20 rounded-lg -z-10" />
          </div>

          {/* Right: Coach Presentation & Methodology */}
          <div className="lg:col-span-7">
            
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 text-xs font-heading font-bold tracking-[0.2em] text-[#E89455] uppercase mb-3">
              <Sparkles className="w-4 h-4 text-[#FF6A1A]" />
              <span>DENJ SETTIMO · STUDIO PERSONAL COACHING DS</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold tracking-tight text-white uppercase leading-[1.05] mb-6">
              IL TUO OBIETTIVO. <br />
              <span className="text-[#E89455]">IL NOSTRO METODO.</span>
            </h2>

            {/* Lead Narrative */}
            <p className="text-lg text-[#D4D4D4] leading-relaxed mb-6 font-medium">
              «Non esistono persone senza genetica per cambiare. Esistono persone che hanno sempre applicato stimoli sbagliati, con carichi scorretti e senza una progressione calibrata sul proprio corpo.»
            </p>

            <div className="space-y-4 text-sm sm:text-base text-[#A8A8A8] leading-relaxed font-normal mb-8">
              <p>
                Sono <strong className="text-white">Denj Settimo</strong>, Dottore con <strong className="text-white">Laurea Triennale in Scienze delle Attività Motorie e Sportive</strong>, fondatore di Olympia Gym DS e del metodo Studio Personal Coaching DS a Piazza Armerina. Il mio obiettivo non è farti sudare fine a sé stesso, ma guidarti passo dopo passo attraverso un percorso matematico, biomeccanicamente perfetto e sostenibile.
              </p>
              <p>
                Nel nostro studio privato non troverai mai schede prestampate o sessioni dispersive. Ogni programma viene scritto e continuamente riadattato sui tuoi parametri di forza, mobilità, alimentazione e stile di vita.
              </p>
            </div>

            {/* Qualifications & Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              <div className="p-3.5 rounded bg-[#141414] border border-[#222222] flex items-center gap-3">
                <GraduationCap className="w-5 h-5 text-[#E89455] shrink-0" />
                <div>
                  <div className="text-xs font-heading font-bold text-white tracking-wider">LAUREA IN SCIENZE MOTORIE</div>
                  <div className="text-[11px] text-[#888]">Laurea Triennale in Scienze delle Attività Motorie e Sportive</div>
                </div>
              </div>

              <div className="p-3.5 rounded bg-[#141414] border border-[#222222] flex items-center gap-3">
                <Award className="w-5 h-5 text-[#FF6A1A] shrink-0" />
                <div>
                  <div className="text-xs font-heading font-bold text-white tracking-wider">SPECIALIZZAZIONE RICOMPOSIZIONE</div>
                  <div className="text-[11px] text-[#888]">Protocolli avanzati di ipertrofia e dimagrimento</div>
                </div>
              </div>

              <div className="p-3.5 rounded bg-[#141414] border border-[#222222] flex items-center gap-3">
                <Zap className="w-5 h-5 text-[#FF6A1A] shrink-0" />
                <div>
                  <div className="text-xs font-heading font-bold text-white tracking-wider">BIOMECCANICA DEGLI ESERCIZI</div>
                  <div className="text-[11px] text-[#888]">Traiettorie millimetriche a zero rischio articolare</div>
                </div>
              </div>

              <div className="p-3.5 rounded bg-[#141414] border border-[#222222] flex items-center gap-3">
                <UserCheck className="w-5 h-5 text-[#E89455] shrink-0" />
                <div>
                  <div className="text-xs font-heading font-bold text-white tracking-wider">PRESENZA COSTANTE 1-TO-1</div>
                  <div className="text-[11px] text-[#888]">Supporto continuo in palestra e via WhatsApp</div>
                </div>
              </div>

              <div className="p-3.5 rounded bg-[#141414] border border-[#222222] flex items-center gap-3 sm:col-span-2">
                <Check className="w-5 h-5 text-[#FF6A1A] shrink-0" />
                <div>
                  <div className="text-xs font-heading font-bold text-white tracking-wider">RISULTATI DOCUMENTATI</div>
                  <div className="text-[11px] text-[#888]">Oltre 500 trasformazioni reali misurate nel tempo</div>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center gap-3 px-7 py-3.5 text-xs font-heading font-bold tracking-wider text-white bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] rounded hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(197,106,50,0.3)] cursor-pointer"
              >
                <span>CONOSCI IL COACH & PRENOTA VALUTAZIONE</span>
              </button>

              <a
                href={`https://wa.me/${GYM_CONTACTS.whatsappNumber}?text=Ciao%20Denj%2C%20vorrei%20prenotare%20una%20consulenza%20conoscitiva%20per%20un%20percorso%20personalizzato.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-heading font-semibold tracking-wider text-[#E89455] bg-[#171717] border border-[#C56A32]/40 rounded hover:bg-[#C56A32]/10 hover:border-[#C56A32] transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>SCRIVI A DENJ SU WHATSAPP</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
