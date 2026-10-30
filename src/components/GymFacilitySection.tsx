import React, { useState } from 'react';
import { FACILITY_HIGHLIGHTS, FacilitySpotlight } from '../data/gymData';
import { GymGraphicAsset } from './GymGraphicAsset';
import { Check, Shield, Layers, Dumbbell, Compass, Maximize2 } from 'lucide-react';

export const GymFacilitySection: React.FC = () => {
  const [selectedFacility, setSelectedFacility] = useState<FacilitySpotlight>(FACILITY_HIGHLIGHTS[0]);

  return (
    <section id="la-palestra" className="py-24 bg-[#0A0A0A] relative border-b border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-heading font-bold tracking-[0.25em] text-[#E89455] uppercase block mb-3">
              LA NOSTRA STRUTTURA A PIAZZA ARMERINA
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold tracking-tight text-white uppercase leading-[1.05]">
              DENTRO <br />
              <span className="text-[#E89455]">OLYMPIA GYM DS</span>
            </h2>
          </div>
          <p className="text-sm text-[#A0A0A0] max-w-md font-normal leading-relaxed">
            Spazi progettati per chi si allena seriamente. Attrezzature professionali per il sovraccarico progressivo, manubri fino a 50kg e uno studio 1-to-1 dedicato al coaching privato.
          </p>
        </div>

        {/* Dynamic Facility Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          
          {/* Main Visual Arena (7 cols) */}
          <div className="lg:col-span-7">
            <div className="relative rounded-xl overflow-hidden border-2 border-[#C56A32]/40 bg-[#141414] shadow-2xl group">
              <div className="aspect-[16/10] w-full">
                <GymGraphicAsset type="weights" className="w-full h-full" alt="Olympia Gym DS Sala Pesi" />
              </div>

              {/* Overlay Ribbon */}
              <div className="absolute top-4 left-4 bg-[#0E0E0E]/90 border border-[#C56A32]/50 px-3.5 py-1.5 rounded backdrop-blur-md">
                <span className="text-[11px] font-heading font-bold text-[#E89455] tracking-widest uppercase">
                  {selectedFacility.category}
                </span>
              </div>

              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#080808] via-[#080808]/80 to-transparent p-6">
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-white uppercase tracking-wide">
                  {selectedFacility.title}
                </h3>
                <p className="text-xs text-[#B7B7B7] mt-1 max-w-lg">
                  {selectedFacility.description}
                </p>
              </div>
            </div>
          </div>

          {/* Facility Selector Cards (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {FACILITY_HIGHLIGHTS.map((item) => {
              const isSelected = item.id === selectedFacility.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedFacility(item)}
                  className={`p-4 sm:p-5 rounded-lg border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#181818] border-[#C56A32] shadow-[0_0_15px_rgba(197,106,50,0.25)]'
                      : 'bg-[#111111] border-[#222222] hover:border-[#383838]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono text-[#E89455] uppercase tracking-wider">
                      {item.category}
                    </span>
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-[#FF6A1A] animate-pulse" />
                    )}
                  </div>
                  <h4 className="text-base font-heading font-bold text-white uppercase tracking-wide mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#999999] line-clamp-2 mb-3">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.specs.map((spec, idx) => (
                      <span key={idx} className="text-[10px] bg-[#202020] px-2 py-0.5 rounded text-[#D0D0D0] border border-[#2D2D2D]">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
