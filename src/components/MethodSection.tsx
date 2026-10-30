import React, { useState } from 'react';
import { METHOD_STEPS, MethodStep } from '../data/gymData';
import { Check, ArrowRight, Activity, Calendar, ShieldCheck, TrendingUp } from 'lucide-react';

export const MethodSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const stepIcons = [Activity, Calendar, ShieldCheck, TrendingUp];

  return (
    <section id="metodo" className="py-24 bg-[#080808] relative border-b border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-heading font-bold tracking-[0.25em] text-[#E89455] uppercase block mb-3">
            METODOLOGIA DENJ SETTIMO
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-bold tracking-tight text-white uppercase leading-[1.05] mb-4">
            IL RISULTATO <br />
            <span className="text-[#E89455]">NON È CASUALE.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A8A8A8] leading-relaxed">
            Una sequenza rigida e collaudata in 4 fasi che trasforma il tuo impegno in guadagni reali di forza, massa magra e salute articolare.
          </p>
        </div>

        {/* 4-Step Interactive Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          {METHOD_STEPS.map((step, index) => {
            const IconComponent = stepIcons[index];
            const isActive = activeStep === index;

            return (
              <div
                key={step.number}
                onClick={() => setActiveStep(index)}
                className={`relative rounded-xl p-6 sm:p-7 bg-[#121212] border transition-all duration-300 cursor-pointer flex flex-col justify-between group ${
                  isActive
                    ? 'border-[#C56A32] shadow-[0_0_25px_rgba(197,106,50,0.2)] bg-gradient-to-b from-[#171717] to-[#111111]'
                    : 'border-[#222222] hover:border-[#C56A32]/50'
                }`}
              >
                <div>
                  {/* Top Row: Big Copper Number + Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-heading text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-[#E89455] to-[#C56A32]">
                      {step.number}
                    </span>
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                      isActive ? 'bg-[#C56A32] text-white' : 'bg-[#1C1C1C] text-[#888] group-hover:text-[#E89455]'
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Step Title & Subtitle */}
                  <span className="text-[11px] font-mono tracking-widest text-[#E89455] uppercase block mb-1">
                    {step.subtitle}
                  </span>
                  <h3 className="text-xl font-heading font-bold text-white tracking-wide uppercase mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-[#A8A8A8] leading-relaxed mb-6 font-normal">
                    {step.description}
                  </p>
                </div>

                {/* Micro Details List */}
                <div className="pt-4 border-t border-[#1C1C1C] space-y-2">
                  {step.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-[11px] text-[#C4C4C4]">
                      <Check className="w-3.5 h-3.5 text-[#FF6A1A] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>

                {/* Active Indicator Bar */}
                <div className={`absolute bottom-0 left-6 right-6 h-[2px] transition-all duration-300 ${
                  isActive ? 'bg-gradient-to-r from-[#C56A32] to-[#FF6A1A]' : 'bg-transparent'
                }`} />
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};
