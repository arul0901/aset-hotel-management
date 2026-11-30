import React from 'react';
import { Phone, MessageSquare, ArrowUpRight } from 'lucide-react';
import { CONTENT } from '../data/hotelManagement.content';

export default function MobileCtaBar({ onOpenCounselling }) {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-20 bg-white/95 backdrop-blur-md border-t border-stone-200 px-3 py-2.5 shadow-lg flex items-center justify-between gap-2">
      {/* Call Button */}
      <a
        href={`tel:+91${CONTENT.siteNav.phones.chennai}`}
        className="flex-1 py-2.5 px-2 bg-stone-100 hover:bg-stone-200 text-[#171D19] rounded-sm text-xs font-mono font-semibold flex items-center justify-center gap-1.5 transition-colors border border-stone-300"
        aria-label="Call Admissions Desk"
      >
        <Phone className="w-3.5 h-3.5 text-[#8A4938]" />
        <span>Call</span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={CONTENT.siteNav.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 py-2.5 px-2 bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-[#128C7E] rounded-sm text-xs font-mono font-semibold flex items-center justify-center gap-1.5 transition-colors"
        aria-label="WhatsApp Admissions"
      >
        <MessageSquare className="w-3.5 h-3.5" />
        <span>WhatsApp</span>
      </a>

      {/* Request Call Back */}
      <button
        onClick={() => onOpenCounselling()}
        className="flex-1 py-2.5 px-2 bg-[#171D19] hover:bg-[#8A4938] text-white rounded-sm text-xs font-mono font-semibold uppercase tracking-wider flex items-center justify-center gap-1 transition-colors shadow-2xs"
      >
        <span>Call Back</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
