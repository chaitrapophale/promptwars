'use client';

import { analyzeEventDescription, AdaptiveSettings } from './ai-engine';
import { EventState } from './eventContext';

export function applyAdaptiveSettings(state: EventState, settings: AdaptiveSettings): EventState {
  return {
    ...state,
    mode: settings.mode,
    profile: {
      uiTone: settings.tone,
      accentHue: settings.hue,
      navigationStrictness: settings.navStrictness,
      alertFrequency: settings.alertFrequency,
      aiPersonality: settings.personality,
    },
    // Dynamically adjust other systems if needed
  };
}
