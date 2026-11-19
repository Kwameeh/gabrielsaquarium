'use client';

import React from 'react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { waLink } from '@/lib/whatsapp';

interface FloatingWhatsAppProps {
  number?: string;
}

export function FloatingWhatsApp({ number = '233249384800' }: FloatingWhatsAppProps) {
  const url = waLink(number, "Hello Gabriel's Aquarium, I have an inquiry.");

  return (
    <aside aria-label="WhatsApp quick chat" className="fixed bottom-6 right-6 z-50 pointer-events-auto select-none">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Gabriel's Aquarium on WhatsApp"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] hover:shadow-[0_12px_28px_rgba(37,211,102,0.65)] transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
      >
        <div className="relative flex items-center justify-center">
          <WhatsAppIcon className="w-7 h-7 text-white fill-white drop-shadow-xs" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#F8B828] rounded-full animate-ping" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#F8B828] rounded-full border-2 border-white" />
        </div>

        {/* Desktop hover tooltip */}
        <span className="pointer-events-none absolute right-full mr-3 hidden lg:group-hover:inline-flex items-center px-3 py-1.5 rounded-lg bg-slate-900/90 backdrop-blur-sm text-white text-xs font-semibold whitespace-nowrap shadow-lg border border-white/10 transition-all duration-200">
          Chat on WhatsApp
        </span>
      </a>
    </aside>
  );
}
