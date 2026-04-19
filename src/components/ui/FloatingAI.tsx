'use client';
import React, { useState } from 'react';
import ChatWidget from '../ai/ChatWidget';
import { Card } from './Card';
import { Button } from './Button';

export const FloatingAI: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const preFilled = [
    "Where is my seat?",
    "Nearest washroom?",
    "Best exit route?",
    "How busy is the food area?"
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      {isOpen && (
        <Card className="w-[calc(100vw-3rem)] h-[550px] md:w-[400px] md:h-[600px] p-0 overflow-hidden shadow-2xl animate-fade-in flex flex-col border-white/10 ring-1 ring-purple-500/20">
          <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
            <div className="flex items-center gap-2">
              <span className="text-xl">✨</span>
              <h3 className="font-bold text-white tracking-tight">Pulse Assistant</h3>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors text-xl"
            >
              ✕
            </button>
          </div>
          
          <div className="flex-1 overflow-hidden flex flex-col">
            <div className="flex-1 overflow-hidden">
              <ChatWidget expanded={true} showInsights={false} />
            </div>
            
            {/* Pre-filled messages */}
            <div className="p-4 bg-black/40 border-t border-white/5">
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Suggested Questions</p>
              <div className="flex flex-wrap gap-2">
                {preFilled.map((msg, i) => (
                  <button 
                    key={i}
                    className="text-[11px] bg-white/5 hover:bg-white/10 text-white/70 hover:text-white px-3 py-2 rounded-lg border border-white/5 transition-all text-left"
                  >
                    {msg}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>
      )}
      
      <Button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full shadow-2xl !p-0 flex items-center justify-center text-3xl transition-all duration-500 hover:scale-110 ${isOpen ? 'rotate-45 bg-zinc-800' : 'bg-purple-600'}`}
      >
        {isOpen ? '✕' : '✨'}
      </Button>
    </div>
  );
};
