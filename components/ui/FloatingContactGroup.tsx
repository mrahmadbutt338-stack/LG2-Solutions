'use client';

import { FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import { useIntroStore } from '@/lib/store/useIntroStore';

export default function FloatingContactGroup() {
  const introFinished = useIntroStore((state) => state.introFinished);
  const whatsappNumber = '923714744978';
  const emailAddress = 'info@logitrixsolutions.com';
  const whatsappMessage = encodeURIComponent('Hi Logitrix Solutions! I would like to discuss a project.');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
  const emailUrl = `mailto:${emailAddress}?subject=${encodeURIComponent('Project Inquiry')}`;

  return (
    <div className={`fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-4 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] ${introFinished ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
      {/* Email Button */}
      <a
        href={emailUrl}
        className="group flex items-center gap-3"
        aria-label="Contact via Email"
      >
        <span className="bg-white text-black text-[10px] font-bold py-1.5 px-3 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none uppercase tracking-widest border border-gold-dark/20">
          Email Us
        </span>
        <div className="w-12 h-12 bg-gold-dark rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(184,134,11,0.3)] hover:scale-110 transition-transform duration-300 border-2 border-white/20">
          <FaEnvelope size={22} className="text-white" />
        </div>
      </a>

      {/* WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3"
        aria-label="Contact on WhatsApp"
      >
        <span className="bg-white text-black text-[10px] font-bold py-1.5 px-3 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none uppercase tracking-widest border border-gold-dark/20">
          Chat with us
        </span>
        <div className="relative">
          <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-25" />
          <div className="relative w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform duration-300 border-2 border-white/20">
            <FaWhatsapp size={32} className="text-white" />
          </div>
        </div>
      </a>
    </div>
  );
}
