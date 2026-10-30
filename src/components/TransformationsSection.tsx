import React, { useState } from 'react';
import { TRANSFORMATIONS_DATA, TransformationItem, GYM_CONTACTS } from '../data/gymData';
import { GymGraphicAsset } from './GymGraphicAsset';
import { MessageCircle, ArrowRight, Clock, Award, SlidersHorizontal, CheckCircle2 } from 'lucide-react';

export const TransformationsSection: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<TransformationItem>(TRANSFORMATIONS_DATA[0]);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0 to 100
  const [viewMode, setViewMode] = useState<'slider' | 'side-by-side'>('slider');

  return (
    <section id="trasformazioni" className="py-24 bg-[#0B0B0B] relative border-b border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-heading font-bold tracking-[0.25em] text-[#E89455] uppercase block mb-3">
            RISULTATI CERTIFICATI SUL CAMPO
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-bold tracking-tight text-white uppercase leading-[1.05] mb-4">
            TRASFORMAZIONI REALI. <br />
            <span className="text-[#E89455]">RISULTATI REALI.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A8A8A8] leading-relaxed">
            Niente promesse miracolose o scorciatoie chimiche. Solo programmazione scientifica, rispetto dei tempi fisiologici e disciplina costante guidata da Denj Settimo.
          </p>
        </div>

        {/* Case Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {TRANSFORMATIONS_DATA.map((item) => {
            const isSelected = item.id === selectedCase.id;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedCase(item)}
                className={`px-4 py-2.5 rounded text-xs font-heading font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] text-white shadow-[0_0_15px_rgba(197,106,50,0.4)]'
                    : 'bg-[#161616] text-[#A0A0A0] hover:text-white border border-[#262626] hover:border-[#C56A32]/50'
                }`}
              >
                {item.name} ({item.duration})
              </button>
            );
          })}
        </div>

        {/* Transformation Showcase Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#121212] border border-[#222222] rounded-xl p-6 sm:p-8 lg:p-10 shadow-2xl">
          
          {/* Visual Interactive Comparison (7 cols) */}
          <div className="lg:col-span-7">
            
            {/* View Mode Switcher */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-[#888] uppercase tracking-wider">
                {selectedCase.goal}
              </span>
              <div className="flex items-center gap-1 bg-[#1A1A1A] p-1 rounded border border-[#2A2A2A]">
                <button
                  onClick={() => setViewMode('slider')}
                  className={`px-2.5 py-1 text-[11px] font-heading font-bold tracking-wider rounded transition-colors ${
                    viewMode === 'slider' ? 'bg-[#C56A32] text-white' : 'text-[#888] hover:text-white'
                  }`}
                >
                  SLIDER INTERATTIVO
                </button>
                <button
                  onClick={() => setViewMode('side-by-side')}
                  className={`px-2.5 py-1 text-[11px] font-heading font-bold tracking-wider rounded transition-colors ${
                    viewMode === 'side-by-side' ? 'bg-[#C56A32] text-white' : 'text-[#888] hover:text-white'
                  }`}
                >
                  AFFIANCATO
                </button>
              </div>
            </div>

            {viewMode === 'slider' ? (
              /* Draggable Before / After Slider */
              <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-[#2A2A2A] select-none bg-[#0D0D0D]">
                
                {/* DOPO (Bottom Full Layer) */}
                <div className="absolute inset-0">
                  <GymGraphicAsset type="transformation-male-after" className="w-full h-full" alt={`${selectedCase.name} Dopo`} />
                </div>

                {/* PRIMA (Top Clipped Layer) */}
                <div 
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <div className="w-[100%] h-full min-w-[300px]" style={{ width: '100%', minWidth: '100%' }}>
                    <GymGraphicAsset type="transformation-male-before" className="w-full h-full" alt={`${selectedCase.name} Prima`} />
                  </div>
                </div>

                {/* Vertical Divider Line with Copper Glow Handle */}
                <div 
                  className="absolute top-0 bottom-0 w-1 bg-[#E89455] shadow-[0_0_10px_#FF6A1A] cursor-ew-resize z-20"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#1A1A1A] border-2 border-[#E89455] flex items-center justify-center text-white shadow-lg">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#E89455]" />
                  </div>
                </div>

                {/* Interactive Drag Range Input Overlay */}
                <input
                  type="range"
                  min="5"
                  max="95"
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                  aria-label="Confronto prima e dopo"
                />

                <div className="absolute bottom-2 left-2 z-10 text-[10px] bg-black/70 px-2 py-0.5 rounded text-[#A0A0A0] pointer-events-none">
                  Trascina per confrontare
                </div>
              </div>
            ) : (
              /* Side by Side Mode */
              <div className="grid grid-cols-2 gap-3 aspect-[4/3] w-full">
                <div className="rounded-lg overflow-hidden border border-[#262626]">
                  <GymGraphicAsset type="transformation-male-before" className="w-full h-full" alt={`${selectedCase.name} Prima`} />
                </div>
                <div className="rounded-lg overflow-hidden border border-[#C56A32]/60">
                  <GymGraphicAsset type="transformation-male-after" className="w-full h-full" alt={`${selectedCase.name} Dopo`} />
                </div>
              </div>
            )}

          </div>

          {/* Details & Metrics Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#C56A32]/10 border border-[#C56A32]/40 text-[#E89455] text-xs font-heading font-semibold tracking-wider uppercase mb-4">
                <Clock className="w-3.5 h-3.5" />
                <span>PERCORSO DI {selectedCase.duration}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white uppercase tracking-wide mb-2">
                {selectedCase.name} · {selectedCase.age} ANNI
              </h3>

              <div className="text-xs font-mono text-[#E89455] tracking-wider uppercase mb-4">
                {selectedCase.goal}
              </div>

              <p className="text-sm text-[#B7B7B7] leading-relaxed mb-6 font-normal">
                «{selectedCase.story}»
              </p>

              {/* Verified Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="p-3 rounded bg-[#171717] border border-[#262626]">
                  <span className="text-[10px] text-[#888] uppercase tracking-wider block font-heading">Variazione Peso/Adipe</span>
                  <span className="text-base font-heading font-bold text-white mt-0.5 block">{selectedCase.weightChange}</span>
                </div>
                <div className="p-3 rounded bg-[#171717] border border-[#262626]">
                  <span className="text-[10px] text-[#888] uppercase tracking-wider block font-heading">Composizione Corporea</span>
                  <span className="text-base font-heading font-bold text-[#E89455] mt-0.5 block">{selectedCase.bodyFatChange}</span>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-1.5 mb-8">
                {selectedCase.highlights.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-[#D8D8D8]">
                    <CheckCircle2 className="w-4 h-4 text-[#FF6A1A] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct CTA to WhatsApp */}
            <a
              href={`https://wa.me/${GYM_CONTACTS.whatsappNumber}?text=Ciao%20Denj%2C%20ho%20visto%20le%20trasformazioni%20sul%20vostro%20sito%20(in%20particolare%20quella%20di%20${encodeURIComponent(selectedCase.name)})%20e%20voglio%20iniziare%20anch%27io!`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-3 py-4 px-6 rounded text-xs sm:text-sm font-heading font-bold tracking-wider text-white bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] hover:brightness-110 shadow-[0_0_20px_rgba(197,106,50,0.35)] transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>VOGLIO INIZIARE ANCH&apos;IO SU WHATSAPP</span>
              <ArrowRight className="w-4 h-4" />
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};
