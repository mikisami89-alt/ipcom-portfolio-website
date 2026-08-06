'use client';

import { Facebook, Twitter, Youtube, Linkedin } from 'lucide-react';

export default function ContactSocialStrip() {
  const iconClass =
    'text-white transition-all duration-200 ease-in-out hover:scale-[1.10] hover:text-[#f3f3f3] cursor-pointer';

  return (
    <div className="fixed bottom-0 right-0 z-[9998] bg-[#2f2f2f] rounded-tl-2xl px-6 py-3 shadow-[0_-5px_20px_rgba(0,0,0,0.2)]">
      <div className="flex items-center gap-6">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
          <Facebook size={20} className={iconClass} />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
          <Twitter size={20} className={iconClass} />
        </a>
        <a href="https://google.com/+" target="_blank" rel="noopener noreferrer" aria-label="Google Plus">
          <span className="font-bold text-white text-[18px] leading-none transition-all duration-200 ease-in-out hover:scale-[1.10] hover:text-[#f3f3f3] cursor-pointer">
            G+
          </span>
        </a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
          <Youtube size={20} className={iconClass} />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <Linkedin size={20} className={iconClass} />
        </a>
      </div>
    </div>
  );
}
