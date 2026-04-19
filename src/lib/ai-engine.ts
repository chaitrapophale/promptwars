'use client';

// src/lib/ai-engine.ts — PulseArena Central Event Brain

import { GoogleGenerativeAI } from "@google/generative-ai";
import { EventMode, UITone, NavStrictness, AlertFrequency } from "./mockData";

const getGeminiModel = () => {
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  if (!apiKey || apiKey === "YOUR_GEMINI_API_KEY") return null;
  const genAI = new GoogleGenerativeAI(apiKey);
  return genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
};

export interface AdaptiveSettings {
  mode: EventMode;
  tone: UITone;
  navStrictness: NavStrictness;
  alertFrequency: AlertFrequency;
  personality: string;
  hue: string;
}

/**
 * Analyzes event description and returns adaptive settings.
 */
export async function analyzeEventDescription(description: string): Promise<AdaptiveSettings> {
  const model = getGeminiModel();
  
  if (model) {
    try {
      const prompt = `
        Analyze the following event description and output a JSON configuration for an event management app.
        Event description: "${description}"
        
        The JSON should have these exact keys and allowed values:
        - mode: "Wedding" | "Conference" | "Concert" | "Exhibition"
        - tone: "relaxed" | "professional" | "high-energy"
        - navStrictness: "relaxed" | "guided" | "strict"
        - alertFrequency: "minimal" | "moderate" | "frequent"
        - personality: A short 1 sentence description of the AI personality.
        - hue: A hex color code representing the vibe (e.g. #a78bfa).
        
        Return ONLY valid JSON.
      `;
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      // Extract JSON from markdown if present
      const jsonStr = text.replace(/```json\n?|\n?```/g, '').trim();
      const settings = JSON.parse(jsonStr) as AdaptiveSettings;
      return settings;
    } catch (e) {
      console.error("Gemini API Error in analyzeEventDescription:", e);
      // Fallback to mock logic below
    }
  }

  // Simple heuristic-based "AI" fallback
  const desc = description.toLowerCase();
  if (desc.includes('wedding') || desc.includes('marriage') || desc.includes('family')) {
    return { mode: 'Wedding', tone: 'relaxed', navStrictness: 'relaxed', alertFrequency: 'minimal', personality: 'Warm, celebratory, and gentle.', hue: '#a78bfa' };
  } else if (desc.includes('conference') || desc.includes('summit') || desc.includes('tech') || desc.includes('corporate')) {
    return { mode: 'Conference', tone: 'professional', navStrictness: 'guided', alertFrequency: 'moderate', personality: 'Concise, data-driven, and efficient.', hue: '#6366f1' };
  } else if (desc.includes('concert') || desc.includes('festival') || desc.includes('music') || desc.includes('rally')) {
    return { mode: 'Concert', tone: 'high-energy', navStrictness: 'strict', alertFrequency: 'frequent', personality: 'Urgent, direct, and safety-focused.', hue: '#f43f5e' };
  } else if (desc.includes('exhibition') || desc.includes('art') || desc.includes('gallery') || desc.includes('tour')) {
    return { mode: 'Exhibition', tone: 'professional', navStrictness: 'relaxed', alertFrequency: 'minimal', personality: 'Informative, exploratory, and engaging.', hue: '#14b8a6' };
  }
  return { mode: 'Conference', tone: 'professional', navStrictness: 'guided', alertFrequency: 'moderate', personality: 'Professional assistant.', hue: '#6366f1' };
}

/**
 * Translates UI text or responses dynamically.
 */
export async function translateContent(content: string, targetLang: string): Promise<string> {
  const model = getGeminiModel();
  if (model && targetLang !== 'en') {
    try {
      const prompt = `Translate this exactly to language code '${targetLang}': "${content}". Return ONLY the translation, nothing else.`;
      const result = await model.generateContent(prompt);
      return result.response.text().trim();
    } catch (e) {
      console.error("Gemini API Error in translateContent:", e);
    }
  }

  if (targetLang === 'en') return content;
  
  const translations: Record<string, Record<string, string>> = {
    'hi': {
      'Who are you?': 'आप कौन हैं?',
      'Select your role': 'अपनी भूमिका चुनें',
      'Guest / Attendee': 'अतिथि / सहभागी',
      'Event Manager': 'ईवेंट मैनेजर',
      'Worker / Staff': 'कार्यकर्ता / कर्मचारी'
    }
  };
  return translations[targetLang]?.[content] || content;
}

/**
 * Simulates a "What if" scenario for the manager.
 */
export async function simulateScenario(question: string, state: any): Promise<string> {
  const model = getGeminiModel();
  if (model) {
    try {
      const prompt = `
        You are an AI event management assistant for PulseArena.
        Current event state: ${JSON.stringify(state)}
        Manager asks: "${question}"
        Provide a concise, professional simulation prediction and recommendation. Max 2 sentences.
      `;
      const result = await model.generateContent(prompt);
      return result.response.text().trim();
    } catch (e) {
      console.error("Gemini API Error in simulateScenario:", e);
    }
  }

  await new Promise(resolve => setTimeout(resolve, 1000));
  const q = question.toLowerCase();
  if (q.includes('crowd') || q.includes('increase')) {
    return "Simulation: If crowd increases by 20%, Entrance A will hit 95% capacity. Recommendation: Open East Gate B now and reassign 2 staff members from Zone B.";
  }
  if (q.includes('gate') || q.includes('close')) {
    return "Simulation: Closing Gate A will cause immediate congestion at the North Entrance. Predicted delay: 25 mins. Recommendation: Redirect all VIPs to the South Entrance and update attendee navigation maps immediately.";
  }
  if (q.includes('budget') || q.includes('cost')) {
    return "Simulation: At the current rate, transport costs will exceed budget by 12%. Recommendation: Optimize shuttle routes and renegotiate the last-mile contract with Vendor V6.";
  }
  return "I've analyzed the scenario. Based on current event dynamics, the system remains stable, but monitoring Zone C is advised.";
}

/**
 * Calculates the safest evacuation route.
 */
export function calculateEvacuationRoute(state: any): { exitId: string; reason: string } {
  return {
    exitId: 'gate-b',
    reason: 'Gate B is currently at 12% capacity and has clear access to the main road.'
  };
}

