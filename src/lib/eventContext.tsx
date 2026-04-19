'use client';
// src/lib/eventContext.tsx — PulseArena Adaptive Engine

import React, { createContext, useContext, useReducer, useCallback, useRef, useEffect } from 'react';
import {
  EventMode, EventDetails, HeatmapZone, Alert, AdaptiveProfile, Language, AgeGroup,
  CrowdSize, VenueElement, ScheduleItem, Seat, VIPGuest, BudgetLog, Vendor, Task,
  mockEvents, mockHeatmapZones, mockAlerts, mockVenueElements, mockSchedule, mockSeats, mockVIPs, mockBudgetLogs, mockVendors, mockTasks,
  adaptationRules, mockSimulationTimeline, SimulationEvent,
} from './mockData';

export interface EventState {
  mode: EventMode;
  eventDetails: EventDetails;
  crowdSize: CrowdSize;
  crowdDensity: number;           // 0-100 global avg
  zones: HeatmapZone[];
  venueElements: VenueElement[];
  alerts: Alert[];
  schedule: ScheduleItem[];
  profile: AdaptiveProfile;
  language: Language;
  ageGroup: AgeGroup;
  // Seating
  seats: Seat[];
  seatingMode: 'assigned' | 'open';
  assignedSeatId?: string;
  // VIP & Vendors
  vips: VIPGuest[];
  vendors: Vendor[];
  budgetLogs: BudgetLog[];
  // Simulation
  isSimulating: boolean;
  simulationTime: number;         // minutes into event
  simulationSpeed: number;        // 1x, 2x, 5x
  // Role
  activeRole: 'Manager' | 'Worker' | 'Attendee' | null;
  // Global Settings
  eventDescription: string;
  currency: string;
  timezone: string;
  workerTasks: Task[];
}

// ─── Actions ──────────────────────────────────────────────
type EventAction =
  | { type: 'SET_MODE'; mode: EventMode }
  | { type: 'SET_ROLE'; role: 'Manager' | 'Worker' | 'Attendee' | null }
  | { type: 'SET_LANGUAGE'; language: Language }
  | { type: 'SET_AGE_GROUP'; ageGroup: AgeGroup }
  | { type: 'SET_EVENT_DESCRIPTION'; description: string }
  | { type: 'APPLY_ADAPTIVE_SETTINGS'; settings: Partial<EventState> }
  | { type: 'SET_SEATING_MODE'; mode: 'assigned' | 'open' }
  | { type: 'SET_ASSIGNED_SEAT'; seatId: string }
  | { type: 'UPDATE_SEAT'; seatId: string; updates: Partial<Seat> }
  | { type: 'ADD_VIP'; vip: VIPGuest }
  | { type: 'UPDATE_VIP'; vipId: string; updates: Partial<VIPGuest> }
  | { type: 'ADD_BUDGET_LOG'; log: BudgetLog }
  | { type: 'UPDATE_BUDGET_LOG'; logId: string; updates: Partial<BudgetLog> }
  | { type: 'EMERGENCY_EVACUATION' }
  | { type: 'UPDATE_ZONES'; zones: HeatmapZone[] }
  | { type: 'UPDATE_ZONE'; zoneId: string; updates: Partial<HeatmapZone> }
  | { type: 'ADD_ALERT'; alert: Alert }
  | { type: 'DISMISS_ALERT'; alertId: string }
  | { type: 'CLEAR_ALERTS' }
  | { type: 'START_SIMULATION' }
  | { type: 'PAUSE_SIMULATION' }
  | { type: 'RESET_SIMULATION' }
  | { type: 'SET_SIMULATION_SPEED'; speed: number }
  | { type: 'SIMULATION_TICK' }
  | { type: 'APPLY_SIMULATION_EVENT'; event: SimulationEvent };

// ─── Compute Adaptive Profile ─────────────────────────────
function computeProfile(mode: EventMode, crowdSize: CrowdSize, density: number): AdaptiveProfile {
  const base = adaptationRules[mode].profile;

  // Override based on crowd density
  if (density > 80) {
    return {
      ...base,
      navigationStrictness: 'strict',
      alertFrequency: 'frequent',
      aiPersonality: base.aiPersonality + ', high-alert',
    };
  }
  if (crowdSize === 'large' && density > 60) {
    return {
      ...base,
      navigationStrictness: 'strict',
      alertFrequency: 'frequent',
    };
  }
  if (crowdSize === 'small' && density < 30) {
    return {
      ...base,
      navigationStrictness: 'relaxed',
      alertFrequency: 'minimal',
    };
  }
  return base;
}

function computeCrowdSize(count: number): CrowdSize {
  if (count <= 500) return 'small';
  if (count <= 5000) return 'medium';
  return 'large';
}

function computeGlobalDensity(zones: HeatmapZone[]): number {
  if (zones.length === 0) return 0;
  return Math.round(zones.reduce((sum, z) => sum + z.currentDensity, 0) / zones.length);
}

// ─── Reducer ──────────────────────────────────────────────
function eventReducer(state: EventState, action: EventAction): EventState {
  switch (action.type) {
    case 'SET_MODE': {
      const details = mockEvents[action.mode];
      const crowdSize = computeCrowdSize(details.attendeeCount);
      const density = computeGlobalDensity(state.zones);
      return {
        ...state,
        mode: action.mode,
        eventDetails: details,
        crowdSize,
        profile: computeProfile(action.mode, crowdSize, density),
      };
    }
    case 'SET_ROLE':
      return { ...state, activeRole: action.role };
    case 'SET_LANGUAGE':
      return { ...state, language: action.language };
    case 'SET_AGE_GROUP':
      return { ...state, ageGroup: action.ageGroup };
    case 'SET_EVENT_DESCRIPTION':
      return { ...state, eventDescription: action.description };
    case 'APPLY_ADAPTIVE_SETTINGS':
      return { ...state, ...action.settings };
    case 'SET_SEATING_MODE':
      return { ...state, seatingMode: action.mode };
    case 'SET_ASSIGNED_SEAT':
      return { ...state, assignedSeatId: action.seatId };
    case 'UPDATE_SEAT':
      return { ...state, seats: state.seats.map(s => s.id === action.seatId ? { ...s, ...action.updates } : s) };
    case 'ADD_VIP':
      return { ...state, vips: [action.vip, ...state.vips] };
    case 'UPDATE_VIP':
      return { ...state, vips: state.vips.map(v => v.id === action.vipId ? { ...v, ...action.updates } : v) };
    case 'ADD_BUDGET_LOG':
      return { ...state, budgetLogs: [action.log, ...state.budgetLogs] };
    case 'UPDATE_BUDGET_LOG':
      return { ...state, budgetLogs: state.budgetLogs.map(l => l.id === action.logId ? { ...l, ...action.updates } : l) };
    case 'EMERGENCY_EVACUATION':
      return { 
        ...state, 
        alerts: [{ id: 'emergency', type: 'safety', severity: 'critical', message: 'EMERGENCY: PLEASE EVACUATE VIA NEAREST SAFE EXIT', timestamp: 'NOW' }, ...state.alerts] 
      };
    case 'UPDATE_ZONES': {
      const density = computeGlobalDensity(action.zones);
      return {
        ...state,
        zones: action.zones,
        crowdDensity: density,
        profile: computeProfile(state.mode, state.crowdSize, density),
      };
    }
    case 'UPDATE_ZONE': {
      const zones = state.zones.map(z =>
        z.id === action.zoneId ? { ...z, ...action.updates } : z
      );
      const density = computeGlobalDensity(zones);
      return {
        ...state,
        zones,
        crowdDensity: density,
        profile: computeProfile(state.mode, state.crowdSize, density),
      };
    }
    case 'ADD_ALERT':
      return { ...state, alerts: [action.alert, ...state.alerts].slice(0, 20) };
    case 'DISMISS_ALERT':
      return { ...state, alerts: state.alerts.filter(a => a.id !== action.alertId) };
    case 'CLEAR_ALERTS':
      return { ...state, alerts: [] };
    case 'START_SIMULATION':
      return { ...state, isSimulating: true };
    case 'PAUSE_SIMULATION':
      return { ...state, isSimulating: false };
    case 'RESET_SIMULATION':
      return {
        ...state,
        isSimulating: false,
        simulationTime: 0,
        zones: [...mockHeatmapZones],
        alerts: [...mockAlerts],
        crowdDensity: computeGlobalDensity(mockHeatmapZones),
      };
    case 'SET_SIMULATION_SPEED':
      return { ...state, simulationSpeed: action.speed };
    case 'SIMULATION_TICK': {
      const newTime = state.simulationTime + 1;
      const growth = Math.random() > 0.8 ? 1 : 0;
      const newGlobalDensity = Math.min(100, state.crowdDensity + growth);
      return { 
        ...state, 
        simulationTime: newTime,
        crowdDensity: newGlobalDensity,
        zones: state.zones.map(z => ({
          ...z,
          currentDensity: Math.min(100, z.currentDensity + (Math.random() > 0.8 ? 2 : 0))
        })),
        profile: computeProfile(state.mode, state.crowdSize, newGlobalDensity)
      };
    }
    case 'APPLY_SIMULATION_EVENT': {
      const evt = action.event;
      let newState = { ...state };
      if (evt.type === 'density_change' && evt.zoneId) {
        const data = evt.data as any;
        newState.zones = newState.zones.map(z =>
          z.id === evt.zoneId ? {
            ...z,
            currentDensity: data.density || z.currentDensity,
            predictedDensity: data.predicted || z.predictedDensity,
            trend: data.trend || z.trend,
            isAnomaly: data.isAnomaly ?? z.isAnomaly
          } : z
        );
        newState.crowdDensity = computeGlobalDensity(newState.zones);
        newState.profile = computeProfile(newState.mode, newState.crowdSize, newState.crowdDensity);
      }
      if (evt.type === 'alert' || evt.type === 'ai_insight') {
        const data = evt.data as any;
        newState.alerts = [{ 
          id: `sim-${Date.now()}`, 
          type: evt.type === 'ai_insight' ? 'crowd' : (data.type || 'crowd'), 
          severity: data.severity || 'info', 
          message: data.message, 
          timestamp: `T+${state.simulationTime}` 
        }, ...state.alerts].slice(0, 20);
      }
      return newState;
    }
    default:
      return state;
  }
}

// ─── Initial State ────────────────────────────────────────
const defaultMode: EventMode = 'Conference';
const defaultDetails = mockEvents[defaultMode];
const defaultCrowdSize = computeCrowdSize(defaultDetails.attendeeCount);
const defaultDensity = computeGlobalDensity(mockHeatmapZones);

const initialState: EventState = {
  mode: defaultMode,
  eventDetails: defaultDetails,
  crowdSize: defaultCrowdSize,
  crowdDensity: defaultDensity,
  zones: [...mockHeatmapZones],
  venueElements: [...mockVenueElements],
  alerts: [...mockAlerts],
  schedule: [...mockSchedule],
  profile: computeProfile(defaultMode, defaultCrowdSize, defaultDensity),
  language: 'en',
  ageGroup: 'adult',
  seats: [...mockSeats],
  seatingMode: 'assigned',
  vips: [...mockVIPs],
  vendors: [...mockVendors],
  budgetLogs: [...mockBudgetLogs],
  isSimulating: false,
  simulationTime: 0,
  simulationSpeed: 1,
  activeRole: null,
  eventDescription: '',
  currency: 'USD',
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  workerTasks: [...mockTasks],
};

// ─── Context ──────────────────────────────────────────────
interface EventContextValue {
  state: EventState;
  dispatch: React.Dispatch<EventAction>;
  startSimulation: () => void;
  pauseSimulation: () => void;
  resetSimulation: () => void;
}

const EventContext = createContext<EventContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────
export function EventProvider({ children, initialMode }: { children: React.ReactNode; initialMode?: EventMode }) {
  const init = initialMode
    ? (() => {
        const details = mockEvents[initialMode];
        const cs = computeCrowdSize(details.attendeeCount);
        const d = computeGlobalDensity(mockHeatmapZones);
        return {
          ...initialState,
          mode: initialMode,
          eventDetails: details,
          crowdSize: cs,
          profile: computeProfile(initialMode, cs, d),
        };
      })()
    : initialState;

  const [state, dispatch] = useReducer(eventReducer, init);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startSimulation = useCallback(() => {
    dispatch({ type: 'START_SIMULATION' });
  }, []);

  const pauseSimulation = useCallback(() => {
    dispatch({ type: 'PAUSE_SIMULATION' });
  }, []);

  const resetSimulation = useCallback(() => {
    dispatch({ type: 'RESET_SIMULATION' });
  }, []);

  // Simulation loop
  useEffect(() => {
    if (state.isSimulating) {
      const tickInterval = 2000 / state.simulationSpeed; // 2s at 1x, 1s at 2x, 0.4s at 5x
      intervalRef.current = setInterval(() => {
        dispatch({ type: 'SIMULATION_TICK' });
      }, tickInterval);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [state.isSimulating, state.simulationSpeed]);

  // Apply simulation events at the right time
  useEffect(() => {
    if (!state.isSimulating) return;
    const eventsAtTime = mockSimulationTimeline.filter(
      e => e.timeMinutes === state.simulationTime
    );
    eventsAtTime.forEach(event => {
      dispatch({ type: 'APPLY_SIMULATION_EVENT', event });
    });

    // Auto-stop at end of timeline
    const maxTime = Math.max(...mockSimulationTimeline.map(e => e.timeMinutes));
    if (state.simulationTime > maxTime) {
      dispatch({ type: 'PAUSE_SIMULATION' });
    }
  }, [state.simulationTime, state.isSimulating]);

  return (
    <EventContext.Provider value={{ state, dispatch, startSimulation, pauseSimulation, resetSimulation }}>
      {children}
    </EventContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────
export function useEvent(): EventContextValue {
  const ctx = useContext(EventContext);
  if (!ctx) throw new Error('useEvent must be used within EventProvider');
  return ctx;
}

// ─── Selectors ────────────────────────────────────────────
export function useAdaptiveProfile(): AdaptiveProfile {
  return useEvent().state.profile;
}

export function useTone(): string {
  return useEvent().state.profile.uiTone;
}
