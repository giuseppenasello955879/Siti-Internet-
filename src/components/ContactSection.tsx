import React, { useState } from 'react';
import { GYM_CONTACTS } from '../data/gymData';
import { 
  MapPin, 
  Phone, 
  MessageCircle, 
  Instagram, 
  Navigation, 
  Send, 
  Clock, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    nome: '',
    cognome: '',
    telefono: '',
    email: '',
    obiettivo: 'Ricomposizione Corporea',
    messaggio: '',
    privacyAccepted: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome.trim() || !formData.telefono.trim()) {
      setErrorMessage('Per favore compila almeno Nome e Numero di Telefono.');
      return;
    }
    if (!formData.privacyAccepted) {
      setErrorMessage('È necessario accettare il consenso alla privacy per procedere.');
      return;
    }

    setErrorMessage('');
    setSubmitted(true);
  };

  const getWhatsAppForwardUrl = () => {
    const text = `Ciao Denj, sono ${formData.nome} ${formData.cognome}. Ti contatto dal sito web per informazioni su: ${formData.obiettivo}. Telefono: ${formData.telefono}, Email: ${formData.email || 'non specificata'}. Messaggio: ${formData.messaggio || 'Vorrei essere ricontattato.'}`;
    return `https://wa.me/${GYM_CONTACTS.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contatti" className="py-24 bg-[#080808] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-heading font-bold tracking-[0.25em] text-[#E89455] uppercase block mb-3">
            COME RAGGIUNGERCI E PARLARE CON NOI
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-bold tracking-tight text-white uppercase leading-[1.05] mb-4">
            CONTATTI & <br />
            <span className="text-[#E89455]">SEDE A PIAZZA ARMERINA</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A8A8A8] leading-relaxed">
            Siamo aperti per sessioni di coaching su appuntamento e percorsi guidati in sala. Passa a trovarci o fissa un colloquio informativo.
          </p>
        </div>

        {/* 2-Column Grid: Left Contact Info & Map / Right Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Info Card */}
            <div className="p-6 sm:p-8 rounded-xl bg-[#121212] border border-[#222222] shadow-xl">
              <h3 className="text-2xl font-heading font-bold text-white uppercase tracking-wide mb-6">
                OLYMPIA GYM DS
              </h3>

              <div className="space-y-5 text-sm">
                
                {/* Indirizzo */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded bg-[#1C1C1C] border border-[#C56A32]/40 flex items-center justify-center text-[#E89455] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-heading font-semibold tracking-wider text-[#888] uppercase block">Indirizzo</span>
                    <p className="text-white font-medium mt-0.5">{GYM_CONTACTS.address}</p>
                    <p className="text-xs text-[#999]">{GYM_CONTACTS.cap} {GYM_CONTACTS.city} ({GYM_CONTACTS.province}), Italia</p>
                  </div>
                </div>

                {/* Telefono & WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded bg-[#1C1C1C] border border-[#C56A32]/40 flex items-center justify-center text-[#25D366] shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-heading font-semibold tracking-wider text-[#888] uppercase block">Telefono & WhatsApp</span>
                    <a href={GYM_CONTACTS.phoneTel} className="text-white font-medium hover:text-[#E89455] transition-colors block mt-0.5">
                      {GYM_CONTACTS.phoneFormatted}
                    </a>
                    <span className="text-xs text-[#888]">Risposta rapida anche via chat</span>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded bg-[#1C1C1C] border border-[#C56A32]/40 flex items-center justify-center text-[#FF6A1A] shrink-0">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-heading font-semibold tracking-wider text-[#888] uppercase block">Instagram Ufficiale</span>
                    <a 
                      href={GYM_CONTACTS.instagramUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[#E89455] font-semibold hover:underline mt-0.5 block"
                    >
                      @{GYM_CONTACTS.instagramUsername}
                    </a>
                  </div>
                </div>

                {/* Orari */}
                <div className="flex items-start gap-3.5 pt-3 border-t border-[#1C1C1C]">
                  <div className="w-9 h-9 rounded bg-[#1C1C1C] border border-[#333] flex items-center justify-center text-[#A0A0A0] shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="text-xs">
                    <span className="text-[10px] font-heading font-semibold tracking-wider text-[#888] uppercase block">Orari Apertura</span>
                    {GYM_CONTACTS.hours.map((h, i) => (
                      <div key={i} className="flex justify-between gap-4 text-[#C4C4C4] mt-1">
                        <span>{h.days}:</span>
                        <span className="font-mono text-white">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* 4 Action Buttons Grid */}
              <div className="grid grid-cols-2 gap-2.5 mt-8 pt-6 border-t border-[#1F1F1F]">
                <a
                  href={GYM_CONTACTS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded bg-[#1C1C1C] border border-[#333] hover:border-[#C56A32] text-xs font-heading font-bold text-white transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#E89455]" />
                  <span>OTTIENI INDICAZIONI</span>
                </a>

                <a
                  href={GYM_CONTACTS.phoneTel}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded bg-[#1C1C1C] border border-[#333] hover:border-[#C56A32] text-xs font-heading font-bold text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E89455]" />
                  <span>CHIAMA ORA</span>
                </a>

                <a
                  href={GYM_CONTACTS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded bg-[#1C1C1C] border border-[#25D366]/40 hover:border-[#25D366] text-xs font-heading font-bold text-white transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>WHATSAPP</span>
                </a>

                <a
                  href={GYM_CONTACTS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded bg-[#1C1C1C] border border-[#FF6A1A]/40 hover:border-[#FF6A1A] text-xs font-heading font-bold text-white transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#FF6A1A]" />
                  <span>INSTAGRAM</span>
                </a>
              </div>

            </div>

            {/* Google Maps Embed for Piazza Armerina */}
            <div className="rounded-xl overflow-hidden border border-[#262626] bg-[#141414] shadow-xl">
              <div className="p-3 bg-[#181818] border-b border-[#222] flex items-center justify-between text-xs">
                <span className="font-heading font-bold text-[#E89455] tracking-wider uppercase">Mappa Interattiva</span>
                <span className="text-[#888]">Piazza Armerina (EN)</span>
              </div>
              <iframe
                title="Mappa Posizione Olympia Gym DS - Via Pietro Mascagni Piazza Armerina"
                src="https://maps.google.com/maps?q=Via%20Pietro%20Mascagni%2C%2094015%20Piazza%20Armerina%20EN&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="220"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(110%)' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>

          {/* Right Column: Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-xl bg-[#121212] border border-[#222222] shadow-2xl relative">
              
              <div className="mb-8">
                <span className="text-[11px] font-mono tracking-widest text-[#E89455] uppercase block mb-1">
                  RICHIESTA DIRETTA
                </span>
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white uppercase tracking-wide">
                  RICHIEDI INFORMAZIONI SUI PERCORSI
                </h3>
                <p className="text-xs sm:text-sm text-[#A0A0A0] mt-1">
                  Compila i campi sottostanti. Ti risponderemo telefonicamente o su WhatsApp entro poche ore.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 rounded-lg bg-[#181818] border border-[#25D366]/40 text-center animate-in fade-in duration-200">
                  <div className="w-14 h-14 rounded-full bg-[#25D366]/10 border border-[#25D366] flex items-center justify-center text-[#25D366] mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-heading font-bold text-white uppercase tracking-wide mb-2">
                    Richiesta Inviata con Successo!
                  </h4>
                  <p className="text-sm text-[#B7B7B7] max-w-md mx-auto mb-6">
                    Grazie {formData.nome}, abbiamo preso in carico i tuoi dati. Denj Settimo o lo staff di Olympia Gym DS ti contatteranno a breve al numero <strong className="text-white">{formData.telefono}</strong>.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={getWhatsAppForwardUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded text-xs font-heading font-bold text-white bg-[#25D366] hover:bg-[#20ba59] transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>INVIA SUBITO COPIA SU WHATSAPP</span>
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-3 rounded text-xs font-semibold text-[#888] hover:text-white bg-[#222]"
                    >
                      Invia un&apos;altra richiesta
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  {errorMessage && (
                    <div className="p-3.5 rounded bg-red-950/40 border border-red-500/40 flex items-center gap-3 text-xs text-red-200">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-heading font-semibold text-[#D4D4D4] uppercase tracking-wider mb-1.5">
                        Nome *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                        placeholder="Es. Marco"
                        className="w-full px-4 py-3 rounded bg-[#181818] border border-[#2E2E2E] focus:border-[#C56A32] focus:ring-1 focus:ring-[#C56A32] text-white text-sm outline-none transition-all placeholder:text-[#555]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-heading font-semibold text-[#D4D4D4] uppercase tracking-wider mb-1.5">
                        Cognome
                      </label>
                      <input
                        type="text"
                        value={formData.cognome}
                        onChange={(e) => setFormData({ ...formData, cognome: e.target.value })}
                        placeholder="Es. Rossi"
                        className="w-full px-4 py-3 rounded bg-[#181818] border border-[#2E2E2E] focus:border-[#C56A32] focus:ring-1 focus:ring-[#C56A32] text-white text-sm outline-none transition-all placeholder:text-[#555]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-heading font-semibold text-[#D4D4D4] uppercase tracking-wider mb-1.5">
                        Telefono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.telefono}
                        onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                        placeholder="Es. 333 1234567"
                        className="w-full px-4 py-3 rounded bg-[#181818] border border-[#2E2E2E] focus:border-[#C56A32] focus:ring-1 focus:ring-[#C56A32] text-white text-sm outline-none transition-all placeholder:text-[#555]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-heading font-semibold text-[#D4D4D4] uppercase tracking-wider mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Es. marco@esempio.it"
                        className="w-full px-4 py-3 rounded bg-[#181818] border border-[#2E2E2E] focus:border-[#C56A32] focus:ring-1 focus:ring-[#C56A32] text-white text-sm outline-none transition-all placeholder:text-[#555]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-heading font-semibold text-[#D4D4D4] uppercase tracking-wider mb-1.5">
                      Il Tuo Obiettivo Principale
                    </label>
                    <select
                      value={formData.obiettivo}
                      onChange={(e) => setFormData({ ...formData, obiettivo: e.target.value })}
                      className="w-full px-4 py-3 rounded bg-[#181818] border border-[#2E2E2E] focus:border-[#C56A32] text-white text-sm outline-none transition-all"
                    >
                      <option value="Personal Training 1-to-1">Personal Training 1-to-1 in Studio</option>
                      <option value="Ricomposizione Corporea">Ricomposizione Corporea (Massa magra + perdita grasso)</option>
                      <option value="Dimagrimento & Definizione">Dimagrimento & Definizione</option>
                      <option value="Aumento Massa Muscolare">Aumento Massa Muscolare (Ipertrofia)</option>
                      <option value="Tonificazione & Postura">Tonificazione & Benessere Posturale</option>
                      <option value="Preparazione Atletica">Preparazione Atletica / Concorsi</option>
                      <option value="Schede & Coaching Ibrido">Schede Personalizzate & Coaching Ibrido</option>
                      <option value="Altro / Informazioni Generali">Altro / Informazioni Generali</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-heading font-semibold text-[#D4D4D4] uppercase tracking-wider mb-1.5">
                      Messaggio o Note (Opzionale)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.messaggio}
                      onChange={(e) => setFormData({ ...formData, messaggio: e.target.value })}
                      placeholder="Raccontaci la tua situazione attuale, orari preferiti o eventuali domande..."
                      className="w-full px-4 py-3 rounded bg-[#181818] border border-[#2E2E2E] focus:border-[#C56A32] focus:ring-1 focus:ring-[#C56A32] text-white text-sm outline-none transition-all placeholder:text-[#555]"
                    />
                  </div>

                  <div className="flex items-start gap-3 pt-2">
                    <input
                      type="checkbox"
                      id="privacy"
                      checked={formData.privacyAccepted}
                      onChange={(e) => setFormData({ ...formData, privacyAccepted: e.target.checked })}
                      className="mt-1 w-4 h-4 rounded border-[#444] bg-[#1E1E1E] text-[#C56A32] focus:ring-0 cursor-pointer"
                    />
                    <label htmlFor="privacy" className="text-xs text-[#999] leading-relaxed cursor-pointer">
                      Acconsento al trattamento dei dati personali ai sensi del Regolamento UE 2016/679 (GDPR) per essere ricontattato in merito alla richiesta.
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-3 py-4 rounded text-xs sm:text-sm font-heading font-bold tracking-wider text-white bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] hover:brightness-110 shadow-[0_0_20px_rgba(197,106,50,0.35)] transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>RICHIEDI INFORMAZIONI ORA</span>
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
