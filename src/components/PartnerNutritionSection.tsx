import React, { useState } from 'react';
import { ExternalLink, Copy, Check, Tag, ShoppingBag } from 'lucide-react';

const PARTNER_URL = 'https://www.genesis-nutrition.com';
const DISCOUNT_CODE = 'OLYMPIAGYM25';

export const PartnerNutritionSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(DISCOUNT_CODE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = DISCOUNT_CODE;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section
      id="integrazione"
      className="py-20 bg-[#0B0B0B] relative overflow-hidden border-b border-[#1A1A1A]"
    >
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C56A32]/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-xl bg-[#121212] border border-[#C56A32]/40 p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Copy & Offer Explanation */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-heading font-bold tracking-[0.2em] text-[#E89455] uppercase mb-3">
                <ShoppingBag className="w-4 h-4 text-[#FF6A1A]" />
                <span>PARTNER UFFICIALE INTEGRAZIONE · GENESIS NUTRITION</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold tracking-tight text-white uppercase leading-[1.05] text-balance mb-4">
                OTTIENI IL <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E89455] to-[#FF6A1A] tabular-nums">25% DI SCONTO</span>{' '}
                SU GENESIS NUTRITION.
              </h2>

              <p className="text-sm sm:text-base text-[#B7B7B7] leading-relaxed max-w-2xl mb-6">
                Per supportare al meglio i tuoi allenamenti e il recupero muscolare, abbiamo attivato una convenzione dedicata con{' '}
                <a
                  href={PARTNER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-semibold underline decoration-[#C56A32] underline-offset-4 hover:text-[#E89455] transition-colors"
                >
                  WWW.GENESIS-NUTRITION.COM
                </a>
                . Acquistando sul loro store ufficiale e inserendo il nostro codice sconto{' '}
                <strong className="text-[#E89455] font-mono tracking-wider">{DISCOUNT_CODE}</strong> al checkout, hai diritto subito al{' '}
                <strong className="text-white">25% di sconto</strong> sui tuoi integratori.
              </p>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#9A9A9A]">
                <span>Store ufficiale Genesis Nutrition</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">25% di sconto immediato</span>
                <span aria-hidden="true">·</span>
                <span>Valido su tutto il catalogo online</span>
              </div>
            </div>

            {/* Right: Interactive Discount Code Box & CTA */}
            <div className="lg:col-span-5">
              <div className="rounded-lg bg-[#0B0B0B] border border-[#262626] p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-[#1E1E1E] pb-4">
                  <div>
                    <span className="text-[11px] font-heading font-semibold tracking-[0.2em] text-[#888] uppercase block">
                      CODICE SCONTO RISERVATO
                    </span>
                    <span className="text-xs text-[#B7B7B7]">
                      Inseriscilo al carrello su Genesis Nutrition
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-heading text-3xl font-bold text-[#FF6A1A] tabular-nums leading-none">
                      -25%
                    </span>
                  </div>
                </div>

                {/* Click-to-copy Code Row */}
                <div className="flex items-center justify-between gap-3 p-3.5 rounded bg-[#161616] border border-[#C56A32]/50">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Tag className="w-4 h-4 text-[#E89455] shrink-0" />
                    <span className="font-mono text-lg sm:text-xl font-bold tracking-[0.14em] text-white select-all truncate">
                      {DISCOUNT_CODE}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-heading font-bold tracking-wider uppercase transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      copied
                        ? 'bg-[#25D366]/20 border border-[#25D366] text-[#25D366]'
                        : 'bg-[#222222] border border-[#333333] text-white hover:border-[#C56A32] hover:text-[#E89455]'
                    }`}
                    aria-label="Copia il codice sconto OLYMPIAGYM25"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>COPIATO</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>COPIA CODICE</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Primary External Link CTA */}
                <a
                  href={PARTNER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-5 rounded text-xs sm:text-sm font-heading font-bold tracking-wider text-white bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] hover:brightness-110 shadow-[0_0_20px_rgba(197,106,50,0.35)] transition-all whitespace-nowrap"
                >
                  <span>ACQUISTA SU WWW.GENESIS-NUTRITION.COM</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
