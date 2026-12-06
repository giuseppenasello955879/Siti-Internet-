import React from 'react';
import { GYM_CONTACTS } from '../data/gymData';
import {
  GraduationCap,
  Award,
  MessageCircle,
  Apple,
  ArrowRight,
  CheckCircle2,
  Stethoscope,
  Phone,
  Mail,
  FileText,
} from 'lucide-react';

interface StaffSectionProps {
  onOpenConsultation: () => void;
}

export const StaffSection: React.FC<StaffSectionProps> = ({ onOpenConsultation }) => {
  const nutritionistMilestones = [
    {
      year: '2008',
      title: 'Laurea in Farmacia',
      institution: 'Università di Roma "La Sapienza"',
    },
    {
      year: '2015',
      title: 'Laurea in Alimentazione e Nutrizione Umana',
      institution: 'Università degli Studi di Milano',
    },
    {
      year: '2020',
      title: 'Master in Nutrizione Clinica',
      institution: 'Alta Formazione Specialistica',
    },
  ];

  const orthopedicMilestones = [
    {
      year: '2020',
      title: 'Laurea Magistrale in Medicina e Chirurgia',
      institution: 'Università degli Studi di Palermo · 110/110 e lode',
    },
    {
      year: '2026',
      title: 'Specializzazione in Ortopedia e Traumatologia',
      institution: 'Università degli Studi di Torino · 70/70',
    },
    {
      year: 'OGGI',
      title: 'Incarico Ospedaliero & Libera Professione',
      institution: 'P.O. Chiello · Piazza Armerina (EN)',
    },
  ];

  return (
    <section id="staff" className="py-24 bg-[#080808] relative overflow-hidden border-b border-[#1A1A1A]">
      {/* Ambient copper accent glow */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#C56A32]/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-heading font-bold tracking-[0.2em] text-[#E89455] uppercase mb-3">
            <Apple className="w-4 h-4 text-[#FF6A1A]" />
            <span>IL NOSTRO STAFF MULTIDISCIPLINARE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold tracking-tight text-white uppercase leading-[1.05] text-balance">
            ALLENAMENTO, NUTRIZIONE E SALUTE ARTICOLARE: <br />
            <span className="text-[#E89455]">IL TEAM PER I TUOI RISULTATI.</span>
          </h2>
        </div>

        <div className="space-y-10">
          {/* Staff Member 1: Dottoressa Nutrizionista */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-[#111111] border border-[#222222] rounded-xl p-6 sm:p-8 lg:p-10 shadow-2xl">
            {/* Left: Nutritionist Photo (5 cols) */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-lg overflow-hidden border-2 border-[#C56A32]/40 bg-[#171717] shadow-2xl group">
                <div className="aspect-[3/4] w-full relative overflow-hidden">
                  <img
                    src="/assets/aistudio/WhatsApp_Image_2026-11-13_at_07.28.15_bbb8c6b6.jpeg"
                    alt="Dottoressa Nutrizionista - Staff Olympia Gym DS"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/20 to-transparent pointer-events-none" />
                </div>

                {/* Bottom Caption Overlay */}
                <div className="absolute bottom-0 inset-x-0 p-6 pt-12 bg-gradient-to-t from-[#080808] via-[#080808]/90 to-transparent">
                  <span className="text-[11px] font-heading font-bold tracking-[0.2em] text-[#E89455] uppercase block mb-1">
                    AREA NUTRIZIONE &amp; BENESSERE
                  </span>
                  <h3 className="text-2xl font-heading font-bold text-white uppercase tracking-wide">
                    DOTTORESSA NUTRIZIONISTA
                  </h3>
                  <p className="text-xs text-[#B7B7B7] mt-0.5">
                    Nutrizione Clinica · Alimentazione Umana · Team Olympia Gym DS
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Bio, Academic Path & Integration (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                <div className="p-5 sm:p-6 rounded-lg bg-[#161616] border border-[#262626] mb-6">
                  <p className="text-base sm:text-lg text-[#F0F0F0] leading-relaxed font-normal italic">
                    «Ho conseguito la laurea in Farmacia presso l&apos;Università di Roma &ldquo;La Sapienza&rdquo; nel 2008. Ma il mio interesse per gli alimenti e l&apos;alimentazione sana mi ha spinto ad approfondire gli studi ed ho conseguito la laurea in Alimentazione e Nutrizione Umana presso l&apos;Università di Milano nel 2015. Nel 2020 ho terminato il master in Nutrizione Clinica.»
                  </p>
                </div>

                <div className="mb-6">
                  <h4 className="text-xs font-heading font-bold tracking-[0.2em] text-[#E89455] uppercase mb-4">
                    PERCORSO ACCADEMICO E QUALIFICHE
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {nutritionistMilestones.map((item) => (
                      <div
                        key={item.year}
                        className="p-4 rounded-lg bg-[#151515] border border-[#252525] hover:border-[#C56A32]/50 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-heading text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#E89455] to-[#FF6A1A] tabular-nums">
                            {item.year}
                          </span>
                          <GraduationCap className="w-4 h-4 text-[#C56A32]" />
                        </div>
                        <h5 className="text-xs font-heading font-bold text-white uppercase tracking-wide leading-snug mb-1">
                          {item.title}
                        </h5>
                        <p className="text-[11px] text-[#9A9A9A] leading-snug">
                          {item.institution}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#1F1F1F]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#FF6A1A] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-heading font-bold text-white tracking-wide uppercase">
                        PIANI ALIMENTARI SU MISURA
                      </div>
                      <p className="text-[11px] text-[#8E8E8E] mt-0.5">
                        Strategie nutrizionali calibrate sui tuoi allenamenti e sul tuo stile di vita.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Award className="w-4 h-4 text-[#E89455] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-heading font-bold text-white tracking-wide uppercase">
                        SUPPORTO CLINICO E SPORTIVO
                      </div>
                      <p className="text-[11px] text-[#8E8E8E] mt-0.5">
                        Approccio scientifico per ricomposizione corporea, dimagrimento e salute metabolica.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  href={`https://wa.me/${GYM_CONTACTS.whatsappNumber}?text=Ciao%20Denj%2C%20vorrei%20ricevere%20informazioni%20per%20una%20consulenza%20nutrizionale%20con%20la%20vostra%20Nutrizionista.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-heading font-bold tracking-wider text-white bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] rounded hover:brightness-110 shadow-[0_0_20px_rgba(197,106,50,0.3)] transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>PRENOTA CONSULENZA NUTRIZIONALE</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-heading font-semibold tracking-wider text-[#E89455] bg-[#171717] border border-[#C56A32]/40 rounded hover:bg-[#C56A32]/10 hover:border-[#C56A32] transition-all cursor-pointer"
                >
                  <span>PERCORSO TRAINING + NUTRIZIONE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Staff Member 2: Dott. Salvatore Iacono - Ortopedia e Traumatologia */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-[#111111] border border-[#222222] rounded-xl p-6 sm:p-8 lg:p-10 shadow-2xl">
            {/* Left: Doctor Photo (5 cols) */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-lg overflow-hidden border-2 border-[#C56A32]/40 bg-[#171717] shadow-2xl group">
                <div className="aspect-[3/4] w-full relative overflow-hidden">
                  <img
                    src="/assets/aistudio/photo_2026-11-23_21-22-29_79e6a9a2.jpg"
                    alt="Dott. Salvatore Iacono - Medico Chirurgo Specialista in Ortopedia e Traumatologia"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/20 to-transparent pointer-events-none" />
                </div>

                {/* Bottom Caption Overlay */}
                <div className="absolute bottom-0 inset-x-0 p-6 pt-12 bg-gradient-to-t from-[#080808] via-[#080808]/90 to-transparent">
                  <span className="text-[11px] font-heading font-bold tracking-[0.2em] text-[#E89455] uppercase block mb-1">
                    MEDICO CHIRURGO · ORTOPEDIA E TRAUMATOLOGIA
                  </span>
                  <h3 className="text-2xl font-heading font-bold text-white uppercase tracking-wide">
                    DOTT. SALVATORE IACONO
                  </h3>
                  <p className="text-xs text-[#B7B7B7] mt-0.5">
                    P.O. Chiello Piazza Armerina · Iscrizione OMCeO Agrigento
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Profile, Academic Milestones & Clinical Focus (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-heading font-bold tracking-[0.2em] text-[#E89455] uppercase mb-3">
                  <Stethoscope className="w-4 h-4 text-[#FF6A1A]" />
                  <span>TRAUMATOLOGIA SPORTIVA &amp; CHIRURGIA ARTICOLARE</span>
                </div>

                <div className="p-5 sm:p-6 rounded-lg bg-[#161616] border border-[#262626] mb-6">
                  <p className="text-sm sm:text-base text-[#F0F0F0] leading-relaxed font-normal">
                    Medico specialista in Ortopedia e Traumatologia, formato presso l&apos;Università degli Studi di Torino, con esperienza clinico-chirurgica maturata in diversi centri ospedalieri d&apos;eccellenza (Ospedale Mauriziano Umberto I, CTO, Ospedale Cottolengo e Ospedale Infantile Regina Margherita di Torino). Particolare interesse per la traumatologia sportiva, la chirurgia artroscopica e conservativa del ginocchio e la chirurgia protesica mini-invasiva di anca e ginocchio. Attualmente libero professionista con incarico ospedaliero presso il P.O. Chiello di Piazza Armerina (EN).
                  </p>
                </div>

                <div className="mb-6">
                  <h4 className="text-xs font-heading font-bold tracking-[0.2em] text-[#E89455] uppercase mb-4">
                    FORMAZIONE UNIVERSITARIA E INCARICHI
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {orthopedicMilestones.map((item) => (
                      <div
                        key={item.year}
                        className="p-4 rounded-lg bg-[#151515] border border-[#252525] hover:border-[#C56A32]/50 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-heading text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#E89455] to-[#FF6A1A] tabular-nums">
                            {item.year}
                          </span>
                          <GraduationCap className="w-4 h-4 text-[#C56A32]" />
                        </div>
                        <h5 className="text-xs font-heading font-bold text-white uppercase tracking-wide leading-snug mb-1">
                          {item.title}
                        </h5>
                        <p className="text-[11px] text-[#9A9A9A] leading-snug">
                          {item.institution}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#1F1F1F]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#FF6A1A] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-heading font-bold text-white tracking-wide uppercase">
                        CHIRURGIA &amp; TRAUMATOLOGIA SPORTIVA
                      </div>
                      <p className="text-[11px] text-[#8E8E8E] mt-0.5">
                        Ricostruzione LCA, lesioni meniscali e cartilaginee, fratture, piede e infiltrazioni articolari.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Award className="w-4 h-4 text-[#E89455] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-heading font-bold text-white tracking-wide uppercase">
                        CHIRURGIA PROTESICA MINI-INVASIVA
                      </div>
                      <p className="text-[11px] text-[#8E8E8E] mt-0.5">
                        Protesi totale d&apos;anca, totale e monocompartimentale di ginocchio e recupero funzionale.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Contacts & CV Action */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <a
                  href="tel:+393272042557"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-heading font-bold tracking-wider text-white bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] rounded hover:brightness-110 shadow-[0_0_20px_rgba(197,106,50,0.3)] transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>CHIAMA · 327 2042557</span>
                </a>

                <a
                  href="mailto:salvatoreiacono.med@gmail.com"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-heading font-semibold tracking-wider text-white bg-[#171717] border border-[#C56A32]/40 rounded hover:bg-[#C56A32]/10 hover:border-[#C56A32] transition-all"
                >
                  <Mail className="w-4 h-4 text-[#E89455]" />
                  <span>salvatoreiacono.med@gmail.com</span>
                </a>

                <a
                  href="/assets/aistudio/CV_Salvatore_Iacono_definitivo_aefdd4c4.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-heading font-semibold tracking-wider text-[#E89455] bg-[#171717] border border-[#2B2B2B] rounded hover:border-[#C56A32] transition-all"
                >
                  <FileText className="w-4 h-4" />
                  <span>CURRICULUM VITAE (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
