import React from 'react';
import { GYM_CONTACTS } from '../data/gymData';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <aside aria-label="Contatto rapido WhatsApp" className="fixed bottom-6 right-6 z-40">
      <a
        href={GYM_CONTACTS.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3 px-4 py-3 bg-[#171717] hover:bg-[#202020] border-2 border-[#25D366] rounded-full shadow-[0_0_20px_rgba(37,211,102,0.35)] hover:shadow-[0_0_30px_rgba(37,211,102,0.6)] transition-all duration-300 hover:scale-105"
        aria-label="Contatta Denj Settimo su WhatsApp"
      >
        <div className="relative">
          <MessageCircle className="w-6 h-6 text-[#25D366]" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#25D366] rounded-full animate-ping" />
        </div>
        <div className="flex flex-col text-left pr-1">
          <span className="text-[10px] font-mono tracking-widest text-[#25D366] uppercase font-semibold leading-none">
            ONLINE ORA
          </span>
          <span className="text-xs font-heading font-bold text-white tracking-wider uppercase mt-0.5">
            PARLA CON NOI
          </span>
        </div>
      </a>
    </aside>
  );
};
