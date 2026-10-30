import React, { useState } from 'react';
import { GYM_CONTACTS } from '../data/gymData';
import { MessageCircle, Check, ArrowRight, X, Sparkles } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState('Ricomposizione Corporea');
  const [experience, setExperience] = useState('Intermedio');
  const [days, setDays] = useState('3 sessioni / settimana');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  if (!isOpen) return null;

  const getWhatsAppMessage = () => {
    const text = `Ciao Denj, vorrei iniziare il mio percorso all'Olympia Gym DS! I miei dati:\n- Nome: ${name || 'Non inserito'}\n- Telefono: ${phone || 'Non inserito'}\n- Obiettivo: ${goal}\n- Livello esperienza: ${experience}\n- Frequenza desiderata: ${days}\nQuando possiamo fare la prima valutazione conoscitiva?`;
    return `https://wa.me/${GYM_CONTACTS.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#121212] border border-[#C56A32]/60 rounded-xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#888] hover:text-white p-1 text-xl cursor-pointer"
          aria-label="Chiudi finestra"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-heading font-bold tracking-widest text-[#E89455] uppercase mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#FF6A1A]" />
            <span>VALUTAZIONE INIZIALE GUIDATA</span>
          </div>
          <h3 className="text-2xl font-heading font-bold text-white uppercase tracking-wide">
            INIZIA IL TUO PERCORSO
          </h3>
          <p className="text-xs text-[#A0A0A0] mt-1">
            Rispondi a 3 rapide domande per permettere a Denj Settimo di comprendere il tuo punto di partenza.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-2 mb-6">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`flex-1 h-1 rounded-full transition-colors ${
                s <= step ? 'bg-gradient-to-r from-[#C56A32] to-[#FF6A1A]' : 'bg-[#222]'
              }`}
            />
          ))}
        </div>

        {/* Step 1: Obiettivo */}
        {step === 1 && (
          <div className="space-y-3">
            <label className="text-xs font-heading font-semibold text-white tracking-wider uppercase block mb-2">
              1. Qual è il tuo obiettivo primario?
            </label>

            {[
              { id: 'Ricomposizione Corporea', desc: 'Perdere grasso e compattare la muscolatura' },
              { id: 'Dimagrimento & Definizione', desc: 'Eliminare i chili di troppo e il grasso ostinato' },
              { id: 'Aumento Massa Muscolare (Ipertrofia)', desc: 'Costruire muscolo, spessore e forza' },
              { id: 'Tonificazione & Benessere Posturale', desc: 'Sollievo schiena, glutei e addome tonici' },
              { id: 'Personal Training 1-to-1 Esclusivo', desc: 'Affiancamento totale ogni singola seduta' },
            ].map((item) => (
              <div
                key={item.id}
                onClick={() => setGoal(item.id)}
                className={`p-3 rounded-lg border text-left cursor-pointer transition-all ${
                  goal === item.id
                    ? 'bg-[#1C1C1C] border-[#C56A32] shadow-sm'
                    : 'bg-[#161616] border-[#262626] hover:border-[#383838]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-heading font-bold text-white tracking-wide uppercase">{item.id}</span>
                  {goal === item.id && <Check className="w-4 h-4 text-[#FF6A1A]" />}
                </div>
                <p className="text-[11px] text-[#888] mt-0.5">{item.desc}</p>
              </div>
            ))}

            <button
              onClick={() => setStep(2)}
              className="mt-6 w-full py-3.5 rounded bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] text-xs font-heading font-bold tracking-wider text-white uppercase hover:brightness-110 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>CONTINUA</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 2: Esperienza e Frequenza */}
        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-heading font-semibold text-white tracking-wider uppercase block mb-2">
                2. Che esperienza hai con l&apos;allenamento con i pesi?
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['Principiante', 'Intermedio', 'Avanzato'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setExperience(lvl)}
                    className={`py-3 px-2 rounded text-xs font-heading font-bold tracking-wider uppercase border transition-all ${
                      experience === lvl
                        ? 'bg-[#1C1C1C] border-[#C56A32] text-white'
                        : 'bg-[#161616] border-[#262626] text-[#888] hover:text-white'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <label className="text-xs font-heading font-semibold text-white tracking-wider uppercase block mb-2">
                3. Quante volte a settimana vorresti allenarti?
              </label>
              <div className="space-y-2">
                {['2 sessioni / settimana', '3 sessioni / settimana', '4 o più sessioni / settimana'].map((d) => (
                  <div
                    key={d}
                    onClick={() => setDays(d)}
                    className={`p-3 rounded-lg border text-left cursor-pointer transition-all ${
                      days === d
                        ? 'bg-[#1C1C1C] border-[#C56A32] text-white'
                        : 'bg-[#161616] border-[#262626] text-[#888] hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-heading font-bold tracking-wide uppercase">{d}</span>
                      {days === d && <Check className="w-4 h-4 text-[#FF6A1A]" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <button
                onClick={() => setStep(1)}
                className="py-3 px-4 rounded bg-[#1C1C1C] text-xs font-semibold text-[#888] hover:text-white"
              >
                Indietro
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 py-3.5 rounded bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] text-xs font-heading font-bold tracking-wider text-white uppercase hover:brightness-110 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>ULTIMO PASSO</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Recap & Invio Diretto a Denj su WhatsApp */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-[#181818] border border-[#2A2A2A] text-xs space-y-1.5">
              <div className="text-[11px] font-heading font-bold text-[#E89455] uppercase">Riepilogo percorso:</div>
              <p><strong className="text-white">Obiettivo:</strong> {goal}</p>
              <p><strong className="text-white">Esperienza:</strong> {experience}</p>
              <p><strong className="text-white">Frequenza:</strong> {days}</p>
            </div>

            <div>
              <label className="block text-xs font-heading font-semibold text-[#D4D4D4] uppercase tracking-wider mb-1">
                Il tuo Nome
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Es. Salvatore"
                className="w-full px-4 py-2.5 rounded bg-[#181818] border border-[#2E2E2E] focus:border-[#C56A32] text-white text-xs outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-semibold text-[#D4D4D4] uppercase tracking-wider mb-1">
                Recapito Telefonico (Opzionale)
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Es. 333 1234567"
                className="w-full px-4 py-2.5 rounded bg-[#181818] border border-[#2E2E2E] focus:border-[#C56A32] text-white text-xs outline-none"
              />
            </div>

            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href={getWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="w-full py-4 rounded text-xs sm:text-sm font-heading font-bold tracking-wider text-white bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:brightness-110 flex items-center justify-center gap-2.5 shadow-xl text-center"
              >
                <MessageCircle className="w-5 h-5" />
                <span>INVIA A DENJ SU WHATSAPP ORA</span>
              </a>

              <button
                onClick={() => setStep(2)}
                className="py-2.5 text-xs text-[#888] hover:text-white"
              >
                Modifica risposte
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
