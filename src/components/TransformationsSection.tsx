import React, { useState } from 'react';
import { GYM_CONTACTS } from '../data/gymData';
import { MessageCircle, ArrowRight, SlidersHorizontal, CheckCircle2, Sparkles } from 'lucide-react';

interface TransformationsSectionProps {
  onOpenConsultation?: () => void;
}

const SIMONA_BEFORE_IMAGE =
  '/assets/aistudio/Gemini_Generated_Image_ym42iyym42iyym42__1__605a946a.jpg';
const SIMONA_AFTER_IMAGE =
  '/assets/aistudio/Gemini_Generated_Image_ym42iyym42iyym42_2d338fef.jpg';

export const TransformationsSection: React.FC<TransformationsSectionProps> = ({
  onOpenConsultation,
}) => {
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [viewMode, setViewMode] = useState<'slider' | 'side-by-side'>('slider');

  const tangibleEffects = [
    'Definizione profonda della muscolatura dorsale e delle spalle',
    'Netta riduzione della massa grassa e miglioramento della simmetria',
    'Tonificazione e compattezza della catena cinetica posteriore e glutei',
    'Postura più aperta, forte e atletica frutto di progressione costante',
  ];

  return (
    <section
      id="trasformazioni"
      className="py-24 bg-[#080808] relative overflow-hidden border-b border-[#1A1A1A]"
    >
      {/* Ambient copper glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#C56A32]/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-heading font-bold tracking-[0.2em] text-[#E89455] uppercase mb-3">
            <Sparkles className="w-4 h-4 text-[#FF6A1A]" />
            <span>RISULTATI TANGIBILI · PRIMA &amp; DOPO</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold tracking-tight text-white uppercase leading-[1.05] text-balance mb-4">
            LA TRASFORMAZIONE DI SIMONA. <br />
            <span className="text-[#E89455]">IL LAVORO CHE SI VEDE.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#B7B7B7] leading-relaxed max-w-2xl">
            Trascina lo slider per confrontare la condizione di partenza e il risultato raggiunto grazie a un percorso strutturato di allenamento personalizzato e costanza.
          </p>
        </div>

        {/* Main Transformation Showcase Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#111111] border border-[#222222] rounded-xl p-6 sm:p-8 lg:p-10 shadow-2xl">
          {/* Left Column: Interactive Before/After Slider (7 cols) */}
          <div className="lg:col-span-7">
            {/* View Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2 text-xs text-[#A3A3A3]">
                <span className="font-heading font-semibold text-white uppercase tracking-wider">
                  Simona
                </span>
                <span aria-hidden="true">·</span>
                <span>Sinistra: Prima</span>
                <span aria-hidden="true">/</span>
                <span>Destra: Dopo</span>
              </div>

              <div className="flex items-center gap-1 bg-[#181818] p-1 rounded-lg border border-[#282828]">
                <button
                  type="button"
                  onClick={() => setViewMode('slider')}
                  className={`px-3 py-1.5 text-[11px] font-heading font-bold tracking-wider uppercase rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === 'slider'
                      ? 'bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] text-white'
                      : 'text-[#9A9A9A] hover:text-white'
                  }`}
                >
                  Slider Interattivo
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('side-by-side')}
                  className={`px-3 py-1.5 text-[11px] font-heading font-bold tracking-wider uppercase rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === 'side-by-side'
                      ? 'bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] text-white'
                      : 'text-[#9A9A9A] hover:text-white'
                  }`}
                >
                  Affiancato
                </button>
              </div>
            </div>

            {viewMode === 'slider' ? (
              /* Clean Light Studio Container Framed with Copper Borders */
              <div className="relative aspect-[3/4] max-h-[640px] w-full mx-auto rounded-lg overflow-hidden border-2 border-[#C56A32]/60 bg-white shadow-[0_0_30px_rgba(197,106,50,0.18)] select-none">
                {/* Base Layer (Right Side): DOPO (dark intimo) */}
                <img
                  src={SIMONA_AFTER_IMAGE}
                  alt="Simona dopo il percorso di allenamento a Olympia Gym DS"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-contain bg-white pointer-events-none"
                />

                {/* Top Clipped Layer (Left Side): PRIMA (light intimo) */}
                <img
                  src={SIMONA_BEFORE_IMAGE}
                  alt="Simona prima di iniziare il percorso a Olympia Gym DS"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                  className="absolute inset-0 w-full h-full object-contain bg-white pointer-events-none"
                />

                {/* PRIMA Label (Top Left) */}
                <div className="absolute top-3 left-3 z-10 bg-[#141414]/90 border border-[#C56A32]/50 text-[#F5F5F5] px-3 py-1 rounded text-xs font-heading font-bold tracking-widest uppercase pointer-events-none shadow-md">
                  PRIMA
                </div>

                {/* DOPO Label (Top Right) */}
                <div className="absolute top-3 right-3 z-10 bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] text-white px-3 py-1 rounded text-xs font-heading font-bold tracking-widest uppercase pointer-events-none shadow-md">
                  DOPO
                </div>

                {/* Vertical Divider Line & Copper Handle */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-[#C56A32] shadow-[0_0_12px_rgba(255,106,26,0.7)] pointer-events-none z-20"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#111111] border-2 border-[#E89455] flex items-center justify-center shadow-[0_4px_16px_rgba(0,0,0,0.45)]">
                    <SlidersHorizontal className="w-4 h-4 text-[#E89455]" />
                  </div>
                </div>

                {/* Accessible Interactive Range Overlay */}
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  aria-label="Confronta prima e dopo di Simona trascinando lo slider"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30 touch-pan-y"
                />

                {/* Bottom Helper Hint */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 bg-[#0D0D0D]/85 border border-[#C56A32]/40 px-3 py-1 rounded text-[11px] font-sans text-[#E5E5E5] whitespace-nowrap pointer-events-none">
                  Trascina per confrontare ({sliderPosition}%)
                </div>
              </div>
            ) : (
              /* Side-by-Side Comparison Grid */
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="relative aspect-[3/4] rounded-lg overflow-hidden border-2 border-[#2D2D2D] bg-white shadow-lg">
                  <img
                    src={SIMONA_BEFORE_IMAGE}
                    alt="Simona prima di iniziare il percorso a Olympia Gym DS"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-white"
                  />
                  <div className="absolute top-3 left-3 bg-[#141414]/90 border border-[#C56A32]/50 text-[#F5F5F5] px-2.5 py-1 rounded text-xs font-heading font-bold tracking-widest uppercase">
                    PRIMA
                  </div>
                </div>

                <div className="relative aspect-[3/4] rounded-lg overflow-hidden border-2 border-[#C56A32]/70 bg-white shadow-[0_0_25px_rgba(197,106,50,0.2)]">
                  <img
                    src={SIMONA_AFTER_IMAGE}
                    alt="Simona dopo il percorso di allenamento a Olympia Gym DS"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-white"
                  />
                  <div className="absolute top-3 right-3 bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] text-white px-2.5 py-1 rounded text-xs font-heading font-bold tracking-widest uppercase">
                    DOPO
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Tangible Results Description & Direct WhatsApp CTA (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#E89455] font-medium mb-3">
                <span>Simona</span>
                <span aria-hidden="true">·</span>
                <span>Ricomposizione Corporea</span>
                <span aria-hidden="true">·</span>
                <span>Olympia Gym DS</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white uppercase tracking-wide mb-4 text-balance">
                RISULTATI REALI COSTRUITI CON METODO
              </h3>

              <p className="text-sm sm:text-base text-[#B7B7B7] leading-relaxed mb-6">
                Il confronto di Simona mostra in modo diretto cosa accade quando l&apos;allenamento contro resistenze viene programmato su misura: nessuna scorciatoia, ma lavoro progressivo su carichi, tecnica di esecuzione e continuità nel tempo.
              </p>

              <div className="p-5 rounded-lg bg-[#161616] border border-[#262626] space-y-3 mb-6">
                <h4 className="text-xs font-heading font-bold tracking-[0.18em] text-[#E89455] uppercase">
                  EFFETTI TANGIBILI DELL&apos;ALLENAMENTO
                </h4>
                <ul className="space-y-2.5">
                  {tangibleEffects.map((effect, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D8D8D8] leading-snug"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#FF6A1A] shrink-0 mt-0.5" />
                      <span>{effect}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Conversion CTAs */}
            <div className="space-y-3 pt-2">
              <a
                href={`https://wa.me/${GYM_CONTACTS.whatsappNumber}?text=${encodeURIComponent(
                  'Ciao Denj, ho visto la trasformazione Prima e Dopo di Simona sul sito e vorrei iniziare il mio percorso all’Olympia Gym DS.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-3 py-4 px-6 rounded text-xs sm:text-sm font-heading font-bold tracking-wider text-white bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] hover:brightness-110 shadow-[0_0_20px_rgba(197,106,50,0.35)] transition-all whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>SCRIVICI SU WHATSAPP</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              {onOpenConsultation && (
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded text-xs font-heading font-semibold tracking-wider text-[#E89455] bg-[#171717] border border-[#C56A32]/40 hover:bg-[#C56A32]/10 hover:border-[#C56A32] transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>INIZIA IL TUO PERCORSO</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
