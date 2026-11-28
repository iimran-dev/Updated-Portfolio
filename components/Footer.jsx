'use client';

import Link from "next/link";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { Mail, ArrowUp } from "lucide-react";

function GithubIcon({ size = 18 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function Footer() {
  const lenis = useLenis();
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const scrollToTop = (e) => {
    e.preventDefault();
    lenis?.scrollTo(0, { duration: 1.2 });
  };

  const handleContactClick = (e) => {
    if (isHomePage) {
      e.preventDefault();
      lenis?.scrollTo("#contact", {
        offset: -40,
        duration: 1.2,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    }
  };

  return (
    <footer className="relative w-full bg-[#111111] text-[#AAAAAA] overflow-hidden pt-20 sm:pt-28 pb-14 sm:pb-20 border-t border-[#222222]">
      {/* Subtle Monochrome Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[750px] md:w-[900px] h-[300px] sm:h-[450px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/[0.04] via-white/[0.01] to-transparent blur-3xl pointer-events-none select-none"
      />

      <div className="relative z-10 max-w-[1140px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 xl:px-24 flex flex-col items-center text-center">
        
        {/* Big Text Brand Display: "Imran" in matching editorial white/monochrome */}
        <button
          type="button"
          onClick={scrollToTop}
          className="group focus:outline-none cursor-pointer mb-8 sm:mb-12 transition-transform duration-300 hover:scale-[1.01] active:scale-[0.99]"
          aria-label="Scroll to top"
        >
          <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-[11rem] xl:text-[13rem] font-bold tracking-tighter leading-none select-none text-[#FFFFFF] group-hover:text-[#F7F7F5] transition-colors duration-200">
            Imran.
          </span>
        </button>
        {/* Circular Social Buttons Row matching form input/card tokens (#161616, #282828) */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6">
          <a
            href="https://github.com/iimran-dev"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#282828] bg-[#161616] hover:bg-[#222222] hover:border-white/30 text-[#888888] hover:text-[#FFFFFF] transition-all duration-200 flex items-center justify-center shrink-0 shadow-2xs hover:scale-105 active:scale-95"
          >
            <GithubIcon size={18} />
          </a>

          <a
            href="https://www.linkedin.com/in/imran-m-a-35a89128a/?skipRedirect=true"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#282828] bg-[#161616] hover:bg-[#222222] hover:border-white/30 text-[#888888] hover:text-[#FFFFFF] transition-all duration-200 flex items-center justify-center shrink-0 shadow-2xs hover:scale-105 active:scale-95"
          >
            <LinkedinIcon size={18} />
          </a>

          <a
            href="mailto:info.imran.ma@gmail.com"
            aria-label="Send Email"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#282828] bg-[#161616] hover:bg-[#222222] hover:border-white/30 text-[#888888] hover:text-[#FFFFFF] transition-all duration-200 flex items-center justify-center shrink-0 shadow-2xs hover:scale-105 active:scale-95"
          >
            <Mail size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
