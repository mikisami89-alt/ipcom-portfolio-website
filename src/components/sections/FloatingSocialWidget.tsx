'use client';

import { useState } from 'react';
import { Facebook, Twitter, Youtube, Linkedin, MessageSquare } from 'lucide-react';

export default function FloatingSocialWidget() {
  const [open, setOpen] = useState(false);

  const baseIcon =
    'w-10 h-10 rounded-full bg-[#333333] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.15)] transition-all duration-200 ease-in-out hover:scale-[1.1] hover:bg-[#3f3f3f]';

  return (
    <>
      <div className="fixed bottom-8 right-8 z-[9999] flex items-center overflow-visible">
        <div className="flex items-center gap-3 mr-[86px]">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`${baseIcon} ${open ? 'opacity-100 translate-x-0 pointer-events-auto' : 'opacity-0 translate-x-4 pointer-events-none'} transition duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]`}
            style={{ transitionDelay: open ? '0ms' : '0ms' }}
            aria-label="Facebook"
          >
            <Facebook size={18} />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`${baseIcon} ${open ? 'opacity-100 translate-x-0 pointer-events-auto' : 'opacity-0 translate-x-4 pointer-events-none'} transition duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]`}
            style={{ transitionDelay: open ? '70ms' : '0ms' }}
            aria-label="Twitter"
          >
            <Twitter size={18} />
          </a>
          <a
            href="https://google.com/+"
            target="_blank"
            rel="noopener noreferrer"
            className={`${baseIcon} ${open ? 'opacity-100 translate-x-0 pointer-events-auto' : 'opacity-0 translate-x-4 pointer-events-none'} transition duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]`}
            style={{ transitionDelay: open ? '140ms' : '0ms' }}
            aria-label="Google Plus"
          >
            <span className="font-bold text-xs">G+</span>
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`${baseIcon} ${open ? 'opacity-100 translate-x-0 pointer-events-auto' : 'opacity-0 translate-x-4 pointer-events-none'} transition duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]`}
            style={{ transitionDelay: open ? '210ms' : '0ms' }}
            aria-label="YouTube"
          >
            <Youtube size={18} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`${baseIcon} ${open ? 'opacity-100 translate-x-0 pointer-events-auto' : 'opacity-0 translate-x-4 pointer-events-none'} transition duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]`}
            style={{ transitionDelay: open ? '280ms' : '0ms' }}
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle social links"
          onClick={() => setOpen((v) => !v)}
          className="relative w-[70px] h-[70px] rounded-full bg-[#c40000] shadow-[0_10px_25px_rgba(0,0,0,0.15)] flex items-center justify-center text-white transition-transform duration-300 ease-in-out hover:scale-[1.08]"
        >
          <span className="absolute inset-0 rounded-full pointer-events-none">
            <span className="absolute inset-0 rounded-full bg-[#c40000]/50 animate-ripple" />
            <span className="absolute inset-0 rounded-full bg-[#c40000]/40 animate-ripple delay-[800ms]" />
          </span>
          <MessageSquare size={30} />
        </button>
      </div>

      <style jsx>{`
        @keyframes ripple {
          0% {
            transform: scale(1);
            opacity: 0.5;
          }
          100% {
            transform: scale(1.8);
            opacity: 0;
          }
        }
        .animate-ripple {
          animation: ripple 2s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}
