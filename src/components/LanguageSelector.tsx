'use client';

import { useState } from 'react';
import { useEvent } from '@/lib/eventContext';
import { Language } from '@/lib/mockData';
import { Globe, ChevronDown, Check } from 'lucide-react';

const languages: { code: Language; name: string; native: string }[] = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'es', name: 'Spanish', native: 'Español' },
  { code: 'fr', name: 'French', native: 'Français' },
  { code: 'ja', name: 'Japanese', native: '日本語' },
];

export const LanguageSelector = () => {
  const { state, dispatch } = useEvent();
  const [isOpen, setIsOpen] = useState(false);

  const selectedLang = languages.find(l => l.code === state.language) || languages[0];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 hover:bg-white/20 transition-all text-sm font-medium text-white shadow-lg backdrop-blur-md"
      >
        <Globe className="w-4 h-4 opacity-70" />
        <span>{selectedLang.native}</span>
        <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-3 w-48 bg-black/80 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-2xl z-50 overflow-hidden animate-fade-in">
            <div className="p-2 flex flex-col gap-1">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    dispatch({ type: 'SET_LANGUAGE', language: lang.code });
                    setIsOpen(false);
                  }}
                  className={`
                    w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-all
                    ${state.language === lang.code ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/5 hover:text-white"}
                  `}
                >
                  <div className="flex flex-col items-start">
                    <span className="font-medium">{lang.native}</span>
                    <span className="text-[10px] opacity-40 uppercase tracking-widest">{lang.name}</span>
                  </div>
                  {state.language === lang.code && <Check className="w-4 h-4 text-white" />}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default LanguageSelector;

