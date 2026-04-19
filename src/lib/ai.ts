// src/lib/ai.ts — PulseArena Context-Aware AI Engine

import { EventState } from './eventContext';
import { HeatmapZone, Language, AdaptiveProfile } from './mockData';

/**
 * Proactive AI insight shown above chat
 */
export interface ProactiveInsight {
  id: string;
  message: string;
  severity: 'info' | 'warning' | 'critical';
  actionLabel?: string;
  timestamp: string;
}

/**
 * Route suggestion from AI
 */
export interface RouteSuggestion {
  from: string;
  to: string;
  route: string;
  estimatedMinutes: number;
  avoidZones: string[];
  reason: string;
}

// ─── Personality prefixes by tone ──────────────────────────
const personalityPrefixes: Record<string, string> = {
  relaxed: '🌸 ',
  professional: '📊 ',
  'high-energy': '⚡ ',
};

// ─── Context-Aware Assistant Response ─────────────────────
export async function getAssistantResponse(
  prompt: string,
  state?: EventState
): Promise<string> {
  const tone = state?.profile?.uiTone || 'professional';
  const prefix = personalityPrefixes[tone] || '';
  const mode = state?.mode || 'Conference';

  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  if (apiKey && apiKey !== "YOUR_GEMINI_API_KEY") {
    try {
      const { GoogleGenerativeAI } = await import("@google/generative-ai");
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      
      const systemPrompt = `
        You are the PulseArena AI assistant for a ${mode} event. Your personality is ${tone}.
        Current Event State Context:
        - Crowd Density: ${state?.crowdDensity}%
        - Active Anomalies: ${state?.zones?.filter(z => z.isAnomaly).map(z => z.name).join(', ') || 'None'}
        - Budget Used: $${state?.eventDetails?.spent} / $${state?.eventDetails?.budget}
        
        User Prompt: "${prompt}"
        
        Provide a helpful, concise response (max 3 sentences). Do not use markdown.
      `;
      
      const result = await model.generateContent(systemPrompt);
      return `${prefix}${result.response.text().trim()}`;
    } catch (e) {
      console.error("Gemini API Error in getAssistantResponse:", e);
      // Fallback to mock logic
    }
  }

  await new Promise(resolve => setTimeout(resolve, 600 + Math.random() * 400));

  const lower = prompt.toLowerCase();

  // Heatmap / crowd queries
  if (lower.includes('heatmap') || lower.includes('crowd') || lower.includes('density')) {
    if (state?.zones) {
      const anomalies = state.zones.filter(z => z.isAnomaly);
      if (anomalies.length > 0) {
        const names = anomalies.map(z => z.name).join(', ');
        return `${prefix}I've analyzed the live heatmap. Anomalies detected at: ${names}. ${anomalies[0].suggestedAction || 'Recommend deploying additional staff to these areas.'}`;
      }
      return `${prefix}Current crowd density is at ${state.crowdDensity}% average across all zones. All zones are operating within normal parameters.`;
    }
    return `${prefix}I've analyzed the heatmap. There's a bottleneck at the North Entrance. I recommend opening Gate B to distribute the load.`;
  }

  // Budget queries
  if (lower.includes('budget') || lower.includes('cost') || lower.includes('spend')) {
    if (state?.eventDetails) {
      const pct = Math.round((state.eventDetails.spent / state.eventDetails.budget) * 100);
      const remaining = state.eventDetails.budget - state.eventDetails.spent;
      return `${prefix}Budget utilization is at ${pct}%. $${remaining.toLocaleString()} remaining out of $${state.eventDetails.budget.toLocaleString()} total. ${pct > 85 ? 'Consider reviewing non-essential expenses.' : 'Budget is on track.'}`;
    }
  }

  // Navigation queries
  if (lower.includes('navigate') || lower.includes('direction') || lower.includes('where') || lower.includes('route') || lower.includes('find')) {
    return `${prefix}Based on current crowd data, I recommend using the West Corridor to avoid congestion. The East path is currently ${state?.zones?.find(z => z.id === 'hz-food')?.currentDensity || 70}% occupied.`;
  }

  // Schedule queries
  if (lower.includes('schedule') || lower.includes('session') || lower.includes('next') || lower.includes('happening')) {
    if (state?.schedule && state.schedule.length > 0) {
      const next = state.schedule[0];
      return `${prefix}Coming up: "${next.title}" at ${next.startTime} in ${next.location}${next.speaker ? ` with ${next.speaker}` : ''}. Would you like directions?`;
    }
  }

  // Safety queries
  if (lower.includes('emergency') || lower.includes('medical') || lower.includes('safety') || lower.includes('help')) {
    return `${prefix}The nearest medical station is at the South end of the venue (Medical Station 1). For emergencies, use the SOS button in the app. A safety team member will be dispatched immediately.`;
  }

  // Food queries
  if (lower.includes('food') || lower.includes('eat') || lower.includes('hungry') || lower.includes('drink')) {
    const foodZone = state?.zones?.find(z => z.id === 'hz-food');
    if (foodZone && foodZone.currentDensity > 70) {
      return `${prefix}The Main Food Court is currently busy (${foodZone.currentDensity}% capacity). I'd suggest the Snack Corner on the west side — it's much less crowded right now.`;
    }
    return `${prefix}The Food Court is at moderate capacity. Great time to grab a bite! Head through the main corridor.`;
  }

  // Parking queries
  if (lower.includes('parking') || lower.includes('car') || lower.includes('park')) {
    return `${prefix}Parking Lot A has 180 spots available. VIP Parking has 18 spots remaining. The closest entrance from Parking A is Gate A (Main).`;
  }

  // Mode-specific responses
  const modeResponses: Record<string, string> = {
    Wedding: `${prefix}Everything is running beautifully! The ceremony space is ready and the catering team has confirmed all stations. Enjoy this special day! 💐`,
    Conference: `${prefix}All sessions are running on schedule. The next keynote begins shortly. Would you like me to check room availability or schedule adjustments?`,
    Concert: `${prefix}Sound check completed. Crowd flow at gates is within normal limits. Security sweep is 95% complete. Rock on! 🎸`,
    Exhibition: `${prefix}All exhibition halls are open. Guided tour starts in 20 minutes from the Main Lobby. Would you like directions to a specific exhibit?`,
  };

  if (lower.includes('status') || lower.includes('overview') || lower.includes('update')) {
    return modeResponses[mode] || modeResponses['Conference'];
  }

  // Generic fallback
  return `${prefix}I'm your PulseArena AI assistant for this ${mode.toLowerCase()} event. I can help with crowd analysis, navigation, scheduling, facility info, and more. What would you like to know?`;
}

// ─── Proactive Insights (time-based) ──────────────────────
export function getProactiveInsights(state: EventState): ProactiveInsight[] {
  const insights: ProactiveInsight[] = [];
  const prefix = personalityPrefixes[state.profile.uiTone] || '';

  // Anomaly-based insights
  state.zones.forEach(zone => {
    if (zone.isAnomaly) {
      insights.push({
        id: `anomaly-${zone.id}`,
        message: `${prefix}${zone.name} density at ${zone.currentDensity}%. ${zone.suggestedAction || 'Immediate attention needed.'}`,
        severity: zone.currentDensity > 85 ? 'critical' : 'warning',
        actionLabel: 'View Zone',
        timestamp: `T+${state.simulationTime}`,
      });
    }
  });

  // Prediction-based insights
  state.zones.forEach(zone => {
    if (zone.predictedDensity > zone.currentDensity + 15 && zone.trend === 'rising') {
      insights.push({
        id: `predict-${zone.id}`,
        message: `${prefix}${zone.name} will increase to ${zone.predictedDensity}% in ~10 minutes.`,
        severity: zone.predictedDensity > 80 ? 'warning' : 'info',
        timestamp: `T+${state.simulationTime}`,
      });
    }
  });

  // Alert-frequency filtering
  if (state.profile.alertFrequency === 'minimal') {
    return insights.filter(i => i.severity === 'critical');
  }
  if (state.profile.alertFrequency === 'moderate') {
    return insights.filter(i => i.severity !== 'info');
  }

  return insights;
}

// ─── Navigation Suggestion ────────────────────────────────
export function getNavigationSuggestion(
  from: string,
  to: string,
  zones: HeatmapZone[]
): RouteSuggestion {
  const crowdedZones = zones.filter(z => z.currentDensity > 70);
  const avoidNames = crowdedZones.map(z => z.name);

  // Simple routing logic based on zone data
  const directRoute = crowdedZones.length === 0;

  if (directRoute) {
    return {
      from, to,
      route: `Direct path via Main Corridor`,
      estimatedMinutes: 3,
      avoidZones: [],
      reason: 'All areas clear — direct route available',
    };
  }

  return {
    from, to,
    route: `Via West Corridor → Side Passage (avoiding ${avoidNames.join(', ')})`,
    estimatedMinutes: 5,
    avoidZones: avoidNames,
    reason: `Avoiding congested areas: ${avoidNames.join(', ')}`,
  };
}

// ─── Schedule-based Suggestions ───────────────────────────
export function getScheduleSuggestions(state: EventState): string[] {
  const suggestions: string[] = [];
  const prefix = personalityPrefixes[state.profile.uiTone] || '';

  // Time-based predictions
  if (state.simulationTime >= 25 && state.simulationTime <= 35) {
    suggestions.push(`${prefix}Lunch break approaching. Food Court will peak soon — consider going early.`);
  }

  if (state.simulationTime >= 50) {
    suggestions.push(`${prefix}Event is in closing phase. Recommend opening all exits for smooth departure.`);
  }

  // Schedule awareness
  state.schedule.forEach(item => {
    const [hours, mins] = item.startTime.split(':').map(Number);
    const sessionStartMin = hours * 60 + mins;
    const eventStartMin = 9 * 60; // default 09:00
    const relativeMin = sessionStartMin - eventStartMin;

    if (Math.abs(relativeMin - state.simulationTime) <= 10 && relativeMin > state.simulationTime) {
      suggestions.push(`${prefix}"${item.title}" starts in ${relativeMin - state.simulationTime} minutes at ${item.location}.`);
    }
  });

  return suggestions;
}

// ─── Age-Aware Filtering ──────────────────────────────────
export function getAgeAwareMessage(message: string, ageGroup: string): string {
  if (ageGroup === 'elderly') {
    return message + ' (Accessible routes available. Nearby seating recommended.)';
  }
  if (ageGroup === 'child') {
    return message + ' (Child-friendly path. Stay with your group!)';
  }
  return message;
}

// ─── Legacy exports for backward compatibility ────────────
export async function analyzeCrowdDensity(locationId: string): Promise<{ density: number; anomaly: boolean }> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return {
    density: Math.floor(Math.random() * 100),
    anomaly: Math.random() > 0.8,
  };
}
