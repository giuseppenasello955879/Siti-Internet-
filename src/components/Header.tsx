import React, { useState, useEffect } from 'react';
import { GYM_CONTACTS } from '../data/gymData';
import { MessageCircle, Menu, X, ArrowRight, Phone } from 'lucide-react';

interface HeaderProps {
  onOpenConsultation: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenConsultation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', href: '#home' },
    { label: 'CHI SIAMO', href: '#chi-siamo' },
    { label: 'PERSONAL TRAINING', href: '#personal-training' },
    { label: 'STAFF', href: '#staff' },
    { label: 'PRIMA & DOPO', href: '#trasformazioni' },
    { label: 'SERVIZI', href: '#servizi' },
    { label: 'METODO', href: '#metodo' },
    { label: 'LA PALESTRA', href: '#la-palestra' },
    { label: 'CONTATTI', href: '#contatti' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#080808]/95 backdrop-blur-md border-b border-[#222222] py-3.5 shadow-2xl' 
          : 'bg-gradient-to-b from-[#080808]/90 via-[#080808]/60 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Zone: Clean single-line wordmark with DS copper insignia */}
          <a href="#home" className="flex items-center gap-3 shrink-0 group">
            <div className="w-10 h-10 rounded bg-[#171717] border border-[#C56A32]/60 flex items-center justify-center text-[#E89455] font-heading text-lg font-bold tracking-widest group-hover:border-[#FF6A1A] group-hover:shadow-[0_0_15px_rgba(197,106,50,0.4)] transition-all">
              DS
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-xl sm:text-2xl font-bold tracking-wider text-white group-hover:text-[#E89455] transition-colors whitespace-nowrap leading-none">
                OLYMPIA GYM DS
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#A3A3A3] uppercase font-sans font-medium mt-0.5 whitespace-nowrap">
                DENJ SETTIMO · PIAZZA ARMERINA
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-3.5 2xl:gap-5 text-[11px] 2xl:text-xs font-heading tracking-widest text-[#B7B7B7]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#E89455] transition-colors whitespace-nowrap py-1 relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#C56A32] transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Action Zone: WhatsApp + Primary CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={GYM_CONTACTS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold tracking-wider text-[#E89455] bg-[#171717] border border-[#C56A32]/40 rounded hover:bg-[#C56A32]/10 hover:border-[#C56A32] transition-all whitespace-nowrap"
              aria-label="Contattaci su WhatsApp"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>WHATSAPP</span>
            </a>

            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-heading font-semibold tracking-wider text-white bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] rounded hover:brightness-110 shadow-[0_0_20px_rgba(197,106,50,0.35)] active:scale-95 transition-all whitespace-nowrap"
            >
              <span>INIZIA IL TUO PERCORSO</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 xl:hidden">
            <a
              href={GYM_CONTACTS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-[#25D366] bg-[#171717] border border-[#2A2A2A] rounded hover:border-[#C56A32]"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white bg-[#171717] border border-[#2A2A2A] rounded hover:text-[#E89455] hover:border-[#C56A32] transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0D0D0D]/98 border-b border-[#222] px-6 py-6 shadow-2xl animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-4">
            <div className="pb-3 border-b border-[#1F1F1F]">
              <span className="text-[11px] font-mono tracking-widest text-[#888] uppercase">Studio Personal Coaching DS</span>
              <p className="text-sm font-semibold text-white mt-0.5">Via Pietro Mascagni · Piazza Armerina (EN)</p>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-heading font-semibold tracking-widest text-[#E5E5E5] hover:text-[#E89455] py-1.5 transition-colors border-b border-[#1A1A1A]"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-3 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 text-sm font-heading font-bold tracking-wider text-white bg-gradient-to-r from-[#C56A32] to-[#FF6A1A] rounded shadow-lg"
              >
                <span>INIZIA IL TUO PERCORSO</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={GYM_CONTACTS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-white bg-[#1A1A1A] border border-[#C56A32]/40 rounded hover:bg-[#222]"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>WHATSAPP</span>
                </a>
                <a
                  href={GYM_CONTACTS.phoneTel}
                  className="flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-white bg-[#1A1A1A] border border-white/10 rounded hover:bg-[#222]"
                >
                  <Phone className="w-4 h-4 text-[#E89455]" />
                  <span>333 3700628</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
