'use client';
import React, { useState, useRef, useEffect } from 'react';
import { getAssistantResponse } from '@/lib/ai';
import { t } from '@/lib/i18n';

interface Message {
  role: 'user' | 'ai';
  text: string;
}

// We use a try/catch for useEvent since ChatWidget may render outside EventProvider
let useEventSafe: () => { state: any } | null;
try {
  const mod = require('@/lib/eventContext');
  useEventSafe = () => {
    try { return mod.useEvent(); } catch { return null; }
  };
} catch {
  useEventSafe = () => null;
}

export default function ChatWidget({
  initialMessage,
  showInsights = true,
  expanded = false,
}: {
  initialMessage?: string;
  showInsights?: boolean;
  expanded?: boolean;
}) {
  const eventCtx = useEventSafe?.() || null;
  const state = eventCtx?.state;
  const lang = state?.language || 'en';

  const defaultMsg = initialMessage || t('ai.welcome', lang);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<Message[]>([
    { role: 'ai', text: defaultMsg },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isTyping]);

  const handleSend = async () => {
    if (!chatMessage.trim() || isTyping) return;

    const userMsg = chatMessage.trim();
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatMessage('');
    setIsTyping(true);

    try {
      const response = await getAssistantResponse(userMsg, state || undefined);
      setChatHistory(prev => [...prev, { role: 'ai', text: response }]);
    } catch {
      setChatHistory(prev => [...prev, { role: 'ai', text: 'Sorry, I encountered an error.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className={`flex flex-col h-full bg-surface-container-lowest/60 backdrop-blur-xl ${expanded ? 'h-full' : 'max-h-[500px]'}`}>
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
        {chatHistory.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
          >
            <div className={`
              max-w-[85%] px-5 py-3 rounded-[1.25rem] text-sm leading-relaxed font-body tracking-tight shadow-sm
              ${msg.role === 'user' 
                ? 'editorial-gradient text-white rounded-tr-none' 
                : 'bg-white border border-outline-variant/20 text-on-surface rounded-tl-none'}
            `}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-white px-5 py-4 rounded-[1.25rem] rounded-tl-none border border-outline-variant/20 flex gap-1.5 items-center shadow-sm">
              <span className="w-1.5 h-1.5 bg-primary/30 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 bg-primary/30 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 bg-primary/30 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="p-4 bg-surface-container-low border-t border-outline-variant/10">
        <div className="flex gap-3 bg-white p-1.5 rounded-2xl shadow-inner border border-outline-variant/15">
          <input
            type="text"
            className="flex-1 bg-transparent px-4 py-2 text-sm outline-none font-body text-on-surface placeholder:text-outline"
            placeholder={t('ai.placeholder', lang)}
            value={chatMessage}
            onChange={(e) => setChatMessage(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSend(); }}
            disabled={isTyping}
          />
          <button 
            className="w-10 h-10 editorial-gradient text-white rounded-xl shadow-lg active:scale-90 transition-all disabled:opacity-50 flex items-center justify-center" 
            onClick={handleSend} 
            disabled={isTyping}
          >
            <span className="material-symbols-outlined text-xl">send</span>
          </button>
        </div>
      </div>
    </div>
  );
}


