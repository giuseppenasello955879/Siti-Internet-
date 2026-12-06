import React, { useState } from 'react';
import { GYM_CONTACTS } from '../data/gymData';
import { MapPin, Phone, Instagram, ArrowUp, Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  const [modalType, setModalType] = useState<'privacy' | 'cookie' | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-[#1F1F1F] text-[#888888] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#181818]">
          
          {/* Brand Col (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-[#171717] border border-[#C56A32] flex items-center justify-center text-[#E89455] font-heading font-bold text-lg">
                DS
              </div>
              <div>
                <span className="font-heading text-2xl font-bold tracking-wider text-white block leading-none">
                  OLYMPIA GYM DS
                </span>
                <span className="text-[10px] tracking-[0.25em] text-[#A0A0A0] uppercase font-sans font-medium mt-0.5 block">
                  DENJ SETTIMO · STUDIO PERSONAL COACHING
                </span>
              </div>
            </div>

            <p className="text-xs text-[#999999] max-w-sm leading-relaxed">
              Studio di Personal Coaching e Palestra ad alte prestazioni a Piazza Armerina (EN). Ricomposizione corporea, ipertrofia e allenamento basato su metodo scientifico e biomeccanica.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-[#CCCCCC]">
              <MapPin className="w-4 h-4 text-[#C56A32] shrink-0" />
              <span>{GYM_CONTACTS.address}, {GYM_CONTACTS.cap} {GYM_CONTACTS.city} ({GYM_CONTACTS.province})</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-[#CCCCCC]">
              <Phone className="w-4 h-4 text-[#C56A32] shrink-0" />
              <a href={GYM_CONTACTS.phoneTel} className="hover:text-white transition-colors">
                {GYM_CONTACTS.phoneFormatted}
              </a>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-heading font-bold text-white tracking-[0.2em] uppercase mb-4">
              NAVIGAZIONE
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#home" className="hover:text-[#E89455] transition-colors">Home</a>
              </li>
              <li>
                <a href="#chi-siamo" className="hover:text-[#E89455] transition-colors">Chi Siamo</a>
              </li>
              <li>
                <a href="#personal-training" className="hover:text-[#E89455] transition-colors">Personal Training (Denj Settimo)</a>
              </li>
              <li>
                <a href="#staff" className="hover:text-[#E89455] transition-colors">Il Nostro Staff (Nutrizione &amp; Ortopedia)</a>
              </li>
              <li>
                <a href="#trasformazioni" className="hover:text-[#E89455] transition-colors">Prima &amp; Dopo (Simona)</a>
              </li>
              <li>
                <a href="#servizi" className="hover:text-[#E89455] transition-colors">Servizi & Percorsi</a>
              </li>
              <li>
                <a href="#metodo" className="hover:text-[#E89455] transition-colors">Il Metodo in 4 Fasi</a>
              </li>
              <li>
                <a href="#la-palestra" className="hover:text-[#E89455] transition-colors">La Palestra</a>
              </li>
              <li>
                <a href="#contatti" className="hover:text-[#E89455] transition-colors">Contatti & Sede</a>
              </li>
            </ul>
          </div>

          {/* Social & Legal Links (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-heading font-bold text-white tracking-[0.2em] uppercase mb-4">
              CANALI SOCIAL & ORARI
            </h4>
            
            <div className="flex items-center gap-3">
              <a
                href={GYM_CONTACTS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-[#141414] border border-[#2B2B2B] hover:border-[#FF6A1A] text-xs text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#FF6A1A]" />
                <span>@{GYM_CONTACTS.instagramUsername}</span>
              </a>

              <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-[#141414] border border-[#222] text-xs text-[#666]">
                <span>Facebook</span>
                <span className="text-[10px] text-[#555]">(In allestimento)</span>
              </span>
            </div>

            <div className="pt-2 text-xs space-y-1">
              <span className="font-heading font-semibold text-white block">ORARI SEDE:</span>
              <p>Lun - Ven: 07:30 - 21:30</p>
              <p>Sabato: 08:30 - 18:00</p>
              <p>Domenica: Sessioni speciali su prenotazione</p>
            </div>

            <div className="pt-3 border-t border-[#181818] text-xs space-y-1">
              <span className="font-heading font-semibold text-white block">PARTNER INTEGRAZIONE (-25%):</span>
              <a
                href="https://www.genesis-nutrition.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E89455] hover:text-[#FF6A1A] font-medium transition-colors block"
              >
                WWW.GENESIS-NUTRITION.COM
              </a>
              <p className="text-[#999]">
                Usa il codice sconto <strong className="text-white font-mono">OLYMPIAGYM25</strong> per il 25% di sconto.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Policy Buttons */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Olympia Gym DS · Denj Settimo. Tutti i diritti riservati.</p>

          <div className="flex items-center gap-5">
            <button
              onClick={() => setModalType('privacy')}
              className="hover:text-[#E89455] transition-colors underline-offset-4 hover:underline"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setModalType('cookie')}
              className="hover:text-[#E89455] transition-colors underline-offset-4 hover:underline"
            >
              Cookie Policy
            </button>

            <button
              onClick={scrollToTop}
              className="p-2 rounded bg-[#171717] hover:bg-[#222] text-[#AAA] hover:text-white transition-colors"
              title="Torna su"
              aria-label="Torna all'inizio della pagina"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Legal Modal */}
      {modalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-[#121212] border border-[#C56A32]/60 rounded-xl max-w-lg w-full p-6 sm:p-8 text-left shadow-2xl relative max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => setModalType(null)}
              className="absolute top-4 right-4 text-[#888] hover:text-white text-lg p-1"
            >
              ✕
            </button>

            {modalType === 'privacy' ? (
              <div>
                <h3 className="text-xl font-heading font-bold text-white uppercase tracking-wide mb-4">
                  Informativa sulla Privacy (GDPR)
                </h3>
                <div className="text-xs text-[#B0B0B0] space-y-3 leading-relaxed">
                  <p>
                    Ai sensi del Regolamento UE 2016/679 (GDPR), i dati forniti tramite i moduli di contatto del sito web Olympia Gym DS (nome, cognome, numero di telefono, email ed eventuali note) vengono trattati esclusivamente da <strong>Denj Settimo - Olympia Gym DS</strong>, con sede in Via Pietro Mascagni, 94015 Piazza Armerina (EN).
                  </p>
                  <p>
                    I dati sono raccolti e trattati al solo scopo di rispondere alle richieste di informazioni e consulenza sui percorsi di fitness e personal training. Non vengono ceduti a terzi né utilizzati per scopi di marketing aggressivo non autorizzato.
                  </p>
                  <p>
                    In qualsiasi momento l&apos;utente può richiedere l&apos;aggiornamento, la rettifica o la cancellazione dei propri dati inviando un messaggio WhatsApp al numero 333 3700628 o recandosi direttamente presso la sede.
                  </p>
                </div>
              </div>
            ) : (
              <div>
                <h3 className="text-xl font-heading font-bold text-white uppercase tracking-wide mb-4">
                  Informativa sui Cookie
                </h3>
                <div className="text-xs text-[#B0B0B0] space-y-3 leading-relaxed">
                  <p>
                    Questo sito web utilizza esclusivamente cookie tecnici essenziali necessari al corretto funzionamento della navigazione, delle preferenze di interfaccia e dei collegamenti diretti a WhatsApp e Google Maps.
                  </p>
                  <p>
                    Non utilizziamo cookie di profilazione di terze parti o tracciamenti pubblicitari invasivi. Navigando sul sito, acconsenti all&apos;uso dei cookie tecnici conformemente alle direttive europee vigenti.
                  </p>
                </div>
              </div>
            )}

            <button
              onClick={() => setModalType(null)}
              className="mt-6 w-full py-2.5 rounded bg-[#222] text-xs font-heading font-bold text-white hover:bg-[#333] transition-colors"
            >
              HO CAPITO
            </button>
          </div>
        </div>
      )}

    </footer>
  );
};
