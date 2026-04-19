// src/lib/mockData.ts — PulseArena Expanded Data Layer

// ─── Core Types ───────────────────────────────────────────
export type Role = 'Manager' | 'Worker' | 'Attendee';
export type EventMode = 'Wedding' | 'Conference' | 'Concert' | 'Exhibition';
export type VenueType = 'garden' | 'hall' | 'stadium' | 'gallery';
export type CrowdSize = 'small' | 'medium' | 'large';
export type UITone = 'relaxed' | 'professional' | 'high-energy';
export type NavStrictness = 'relaxed' | 'guided' | 'strict';
export type AlertFrequency = 'minimal' | 'moderate' | 'frequent';
export type AgeGroup = 'child' | 'adult' | 'elderly';
export type Language = 'en' | 'hi' | 'es' | 'fr' | 'ja';
export type Currency = 'USD' | 'INR' | 'EUR' | 'JPY';

// ─── User ─────────────────────────────────────────────────
export interface User {
  id: string;
  name: string;
  role: Role;
  avatarUrl?: string;
}

// ─── Event ────────────────────────────────────────────────
export interface EventDetails {
  id: string;
  name: string;
  mode: EventMode;
  venueType: VenueType;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  attendeeCount: number;
  budget: number;
  spent: number;
  description?: string;
  currency?: Currency;
  timezone?: string;
}

// ─── Venue Elements ───────────────────────────────────────
export type VenueElementType = 'gate' | 'stall' | 'zone' | 'parking' | 'medical' | 'washroom' | 'room';

export interface VenueElement {
  id: string;
  name: string;
  type: VenueElementType;
  subType?: string; // VIP/General/Staff for gates; food/merch/help for stalls; AC/non-AC for rooms
  x: number;        // % position on map (0-100)
  y: number;
  width: number;    // % size
  height: number;
  capacity?: number;
  floor?: number;
  priority?: 'vip' | 'general' | 'staff';
  status?: 'open' | 'closed' | 'busy' | 'fault';
  assignedWorker?: string;
}

// ─── Heatmap Zone ─────────────────────────────────────────
export interface HeatmapZone {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  currentDensity: number;    // 0-100
  predictedDensity: number;  // 0-100 (in 10 min)
  trend: 'rising' | 'falling' | 'stable';
  isAnomaly: boolean;
  suggestedAction?: string;
  flowDirection?: { dx: number; dy: number }; // movement prediction vector
}

// ─── Tasks ────────────────────────────────────────────────
export interface Task {
  id: string;
  title: string;
  description?: string;
  assignedTo: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  category?: 'setup' | 'safety' | 'logistics' | 'vip' | 'fault' | 'emergency';
  deadline?: string;
  locationId?: string;
}

// ─── Vendor ───────────────────────────────────────────────
export interface Vendor {
  id: string;
  name: string;
  category: 'catering' | 'decoration' | 'audio' | 'security' | 'photography' | 'transport';
  status: 'confirmed' | 'pending' | 'cancelled';
  cost: number;
  contact: string;
  rating: number; // 1-5
}

// ─── Schedule ─────────────────────────────────────────────
export interface ScheduleItem {
  id: string;
  title: string;
  startTime: string;   // HH:MM
  endTime: string;
  location: string;
  zoneId?: string;
  speaker?: string;
  category?: string;
  floor?: number;
}

// ─── Alert ────────────────────────────────────────────────
export interface Alert {
  id: string;
  type: 'crowd' | 'safety' | 'logistics' | 'schedule' | 'weather' | 'medical';
  severity: 'info' | 'warning' | 'critical';
  message: string;
  timestamp: string;
  zoneId?: string;
  acknowledged?: boolean;
}

// ─── Logistics ────────────────────────────────────────────
export interface LogisticsItem {
  id: string;
  type: 'room' | 'parking' | 'hotel' | 'travel' | 'fault';
  name: string;
  status: 'available' | 'occupied' | 'reserved' | 'fault';
  details: string;
  capacity?: number;
  isAC?: boolean;
  priority?: 'vip' | 'general';
  assignedWorker?: string;
  floor?: number;
}

// ─── Seating ──────────────────────────────────────────────
export interface Seat {
  id: string;
  label: string; // e.g., "A-12"
  section: string;
  row: string;
  floor: number;
  status: 'available' | 'occupied' | 'reserved' | 'assigned';
  x: number;
  y: number;
  isVIP: boolean;
}

// ─── VIP ──────────────────────────────────────────────────
export interface VIPGuest {
  id: string;
  name: string;
  status: 'arrived' | 'expected' | 'in-room' | 'seated';
  assignedRoomId?: string;
  assignedSeatId?: string;
  location?: { x: number; y: number };
  priority: 'low' | 'medium' | 'high' | 'ultra';
}

// ─── Budget Log ───────────────────────────────────────────
export interface BudgetLog {
  id: string;
  item: string;
  category: 'food' | 'transport' | 'purchase' | 'vendor';
  amount: number;
  status: 'ordered' | 'delivered' | 'in-use';
  timestamp: string;
}

// ─── Simulation ───────────────────────────────────────────
export interface SimulationEvent {
  timeMinutes: number; // minutes into event
  type: 'density_change' | 'alert' | 'ai_insight' | 'schedule' | 'fault';
  zoneId?: string;
  data: Record<string, unknown>;
}

// ─── Adaptive Profile ─────────────────────────────────────
export interface AdaptiveProfile {
  uiTone: UITone;
  accentHue: string;
  navigationStrictness: NavStrictness;
  alertFrequency: AlertFrequency;
  aiPersonality: string;
}

// ─── Adaptation Rules ─────────────────────────────────────
export const adaptationRules: Record<EventMode, { venueType: VenueType; defaultCrowdSize: CrowdSize; profile: AdaptiveProfile }> = {
  Wedding: {
    venueType: 'garden',
    defaultCrowdSize: 'small',
    profile: {
      uiTone: 'relaxed',
      accentHue: '#a78bfa',
      navigationStrictness: 'relaxed',
      alertFrequency: 'minimal',
      aiPersonality: 'warm, gentle, celebratory',
    },
  },
  Conference: {
    venueType: 'hall',
    defaultCrowdSize: 'medium',
    profile: {
      uiTone: 'professional',
      accentHue: '#6366f1',
      navigationStrictness: 'guided',
      alertFrequency: 'moderate',
      aiPersonality: 'concise, data-driven, professional',
    },
  },
  Concert: {
    venueType: 'stadium',
    defaultCrowdSize: 'large',
    profile: {
      uiTone: 'high-energy',
      accentHue: '#f43f5e',
      navigationStrictness: 'strict',
      alertFrequency: 'frequent',
      aiPersonality: 'urgent, direct, safety-focused',
    },
  },
  Exhibition: {
    venueType: 'gallery',
    defaultCrowdSize: 'medium',
    profile: {
      uiTone: 'professional',
      accentHue: '#14b8a6',
      navigationStrictness: 'relaxed',
      alertFrequency: 'minimal',
      aiPersonality: 'informative, exploratory, engaging',
    },
  },
};

// ═══════════════════════════════════════════════════════════
// MOCK DATA
// ═══════════════════════════════════════════════════════════

export const mockUsers: User[] = [
  { id: 'm1', name: 'Sarah Jenkins', role: 'Manager', avatarUrl: 'https://i.pravatar.cc/150?u=m1' },
  { id: 'w1', name: 'David Cho', role: 'Worker', avatarUrl: 'https://i.pravatar.cc/150?u=w1' },
  { id: 'w2', name: 'Elena Rostova', role: 'Worker', avatarUrl: 'https://i.pravatar.cc/150?u=w2' },
  { id: 'w3', name: 'Marcus Williams', role: 'Worker', avatarUrl: 'https://i.pravatar.cc/150?u=w3' },
  { id: 'a1', name: 'John Doe', role: 'Attendee' },
];

export const mockEvents: Record<EventMode, EventDetails> = {
  Wedding: {
    id: 'evt-wed-01', name: 'Johnson & Smith Wedding', mode: 'Wedding', venueType: 'garden',
    date: '2026-06-15', startTime: '16:00', endTime: '23:00',
    location: 'Grand Plaza Hotel', attendeeCount: 150, budget: 50000, spent: 42000,
  },
  Conference: {
    id: 'evt-conf-01', name: 'Tech Innovators Summit 2026', mode: 'Conference', venueType: 'hall',
    date: '2026-09-20', startTime: '09:00', endTime: '18:00',
    location: 'Moscone Center', attendeeCount: 5000, budget: 250000, spent: 180000,
  },
  Concert: {
    id: 'evt-conc-01', name: 'Neon Dreams Music Festival', mode: 'Concert', venueType: 'stadium',
    date: '2026-07-04', startTime: '17:00', endTime: '01:00',
    location: 'City Stadium', attendeeCount: 25000, budget: 1500000, spent: 1200000,
  },
  Exhibition: {
    id: 'evt-exh-01', name: 'Modern Art Expo', mode: 'Exhibition', venueType: 'gallery',
    date: '2026-11-10', startTime: '10:00', endTime: '20:00',
    location: 'National Gallery', attendeeCount: 3000, budget: 100000, spent: 75000,
  },
};

export const mockTasks: Task[] = [
  { id: 't1', title: 'Setup Audio Equipment', description: 'Install speakers at main stage and test levels', assignedTo: 'w1', status: 'Completed', priority: 'High', category: 'setup', deadline: '14:00' },
  { id: 't2', title: 'Check Catering Stations', description: 'Verify all food stations are stocked', assignedTo: 'w2', status: 'In Progress', priority: 'High', category: 'logistics', deadline: '15:00' },
  { id: 't3', title: 'Distribute VIP Badges', description: 'Hand out VIP badges at registration desk', assignedTo: 'w1', status: 'Pending', priority: 'Medium', category: 'vip', deadline: '16:00' },
  { id: 't4', title: 'Security Sweep Zone B', description: 'Complete security check of Zone B before opening', assignedTo: 'w3', status: 'Pending', priority: 'High', category: 'safety', deadline: '15:30' },
  { id: 't5', title: 'Fix Projector in Room 204', description: 'Projector not turning on, needs troubleshooting', assignedTo: 'w2', status: 'Pending', priority: 'Critical', category: 'fault', locationId: 'room-204' },
  { id: 't6', title: 'Escort VIP to Lounge', description: 'Meet VIP at Gate A and escort to VIP lounge', assignedTo: 'w3', status: 'Pending', priority: 'High', category: 'vip', locationId: 'gate-a' },
];

export const mockVenueElements: VenueElement[] = [
  // Gates
  { id: 'gate-a', name: 'Gate A (Main)', type: 'gate', subType: 'General', x: 50, y: 95, width: 12, height: 5, capacity: 500, status: 'open' },
  { id: 'gate-b', name: 'Gate B (East)', type: 'gate', subType: 'General', x: 92, y: 50, width: 5, height: 10, capacity: 300, status: 'open' },
  { id: 'gate-vip', name: 'VIP Entrance', type: 'gate', subType: 'VIP', x: 5, y: 50, width: 5, height: 10, capacity: 100, priority: 'vip', status: 'open' },
  // Stalls
  { id: 'food-1', name: 'Main Food Court', type: 'stall', subType: 'food', x: 60, y: 60, width: 15, height: 12, capacity: 200, status: 'open' },
  { id: 'food-2', name: 'Snack Corner', type: 'stall', subType: 'food', x: 25, y: 70, width: 10, height: 8, capacity: 80, status: 'open' },
  { id: 'merch-1', name: 'Merchandise', type: 'stall', subType: 'merch', x: 80, y: 30, width: 10, height: 8, status: 'open' },
  { id: 'help-1', name: 'Help Desk', type: 'stall', subType: 'help', x: 45, y: 85, width: 8, height: 5, status: 'open' },
  // Zones
  { id: 'zone-main', name: 'Main Stage', type: 'zone', x: 30, y: 15, width: 40, height: 20, capacity: 5000 },
  { id: 'zone-vip', name: 'VIP Lounge', type: 'zone', x: 5, y: 15, width: 18, height: 20, capacity: 200, priority: 'vip' },
  { id: 'zone-b', name: 'Zone B (Breakout)', type: 'zone', x: 75, y: 15, width: 18, height: 20, capacity: 500 },
  // Facilities
  { id: 'medical-1', name: 'Medical Station', type: 'medical', x: 10, y: 85, width: 8, height: 6 },
  { id: 'washroom-1', name: 'Restrooms North', type: 'washroom', x: 85, y: 75, width: 8, height: 6 },
  { id: 'washroom-2', name: 'Restrooms South', type: 'washroom', x: 15, y: 55, width: 8, height: 6 },
  { id: 'parking-1', name: 'Parking Lot A', type: 'parking', x: 30, y: 95, width: 15, height: 5, capacity: 500 },
  // Rooms
  { id: 'room-204', name: 'Room 204', type: 'room', subType: 'AC', x: 75, y: 45, width: 12, height: 10, capacity: 80, floor: 2 },
  { id: 'room-101', name: 'Room 101', type: 'room', subType: 'non-AC', x: 75, y: 60, width: 12, height: 10, capacity: 120, floor: 1 },
];

export const mockHeatmapZones: HeatmapZone[] = [
  { id: 'hz-entrance', name: 'North Entrance', x: 45, y: 90, width: 20, height: 10, currentDensity: 78, predictedDensity: 90, trend: 'rising', isAnomaly: true, suggestedAction: 'Open Gate B to distribute load', flowDirection: { dx: 0, dy: -1 } },
  { id: 'hz-stage', name: 'Main Stage', x: 25, y: 10, width: 50, height: 25, currentDensity: 65, predictedDensity: 55, trend: 'stable', isAnomaly: false, flowDirection: { dx: 0, dy: 0 } },
  { id: 'hz-food', name: 'Food Court', x: 55, y: 55, width: 20, height: 18, currentDensity: 85, predictedDensity: 95, trend: 'rising', isAnomaly: true, suggestedAction: 'Open additional food counter', flowDirection: { dx: 1, dy: 0 } },
  { id: 'hz-vip', name: 'VIP Area', x: 2, y: 10, width: 22, height: 25, currentDensity: 35, predictedDensity: 40, trend: 'stable', isAnomaly: false, flowDirection: { dx: 0, dy: 0 } },
  { id: 'hz-zone-b', name: 'Zone B', x: 72, y: 10, width: 22, height: 25, currentDensity: 20, predictedDensity: 45, trend: 'rising', isAnomaly: false, suggestedAction: 'Zone filling — session starting soon', flowDirection: { dx: -1, dy: -1 } },
  { id: 'hz-restroom', name: 'Restroom Area', x: 80, y: 70, width: 15, height: 12, currentDensity: 50, predictedDensity: 60, trend: 'rising', isAnomaly: false, flowDirection: { dx: 0, dy: 1 } },
];

export const mockVendors: Vendor[] = [
  { id: 'v1', name: 'Gourmet Bites Catering', category: 'catering', status: 'confirmed', cost: 45000, contact: 'chef@gourmetbites.com', rating: 5 },
  { id: 'v2', name: 'SoundWave Audio', category: 'audio', status: 'confirmed', cost: 25000, contact: 'info@soundwave.com', rating: 4 },
  { id: 'v3', name: 'Bloom Décor', category: 'decoration', status: 'confirmed', cost: 18000, contact: 'design@bloom.com', rating: 5 },
  { id: 'v4', name: 'ShieldGuard Security', category: 'security', status: 'confirmed', cost: 30000, contact: 'ops@shieldguard.com', rating: 4 },
  { id: 'v5', name: 'SnapMoments Photography', category: 'photography', status: 'pending', cost: 12000, contact: 'book@snapmoments.com', rating: 5 },
  { id: 'v6', name: 'CityRide Transport', category: 'transport', status: 'confirmed', cost: 15000, contact: 'fleet@cityride.com', rating: 3 },
];

export const mockSchedule: ScheduleItem[] = [
  { id: 's1', title: 'Registration & Welcome', startTime: '09:00', endTime: '09:30', location: 'Main Lobby', zoneId: 'zone-main', category: 'general' },
  { id: 's2', title: 'Keynote: Future of AI', startTime: '09:30', endTime: '10:30', location: 'Main Stage', zoneId: 'zone-main', speaker: 'Dr. Maya Chen', category: 'keynote' },
  { id: 's3', title: 'Coffee Break', startTime: '10:30', endTime: '11:00', location: 'Food Court', zoneId: 'food-1', category: 'break' },
  { id: 's4', title: 'Workshop: Cloud Architecture', startTime: '11:00', endTime: '12:30', location: 'Room 204', zoneId: 'room-204', speaker: 'James Wright', floor: 2, category: 'workshop' },
  { id: 's5', title: 'Panel: Ethics in Tech', startTime: '11:00', endTime: '12:00', location: 'Zone B', zoneId: 'zone-b', speaker: 'Panel', category: 'panel' },
  { id: 's6', title: 'Lunch Break', startTime: '12:30', endTime: '14:00', location: 'Food Court', zoneId: 'food-1', category: 'break' },
  { id: 's7', title: 'Demo: PulseArena Live', startTime: '14:00', endTime: '14:45', location: 'Main Stage', zoneId: 'zone-main', speaker: 'PulseArena Team', category: 'demo' },
  { id: 's8', title: 'Networking Session', startTime: '15:00', endTime: '16:00', location: 'VIP Lounge', zoneId: 'zone-vip', category: 'networking' },
  { id: 's9', title: 'Closing Ceremony', startTime: '16:00', endTime: '17:00', location: 'Main Stage', zoneId: 'zone-main', speaker: 'Organizers', category: 'closing' },
];

export const mockAlerts: Alert[] = [
  { id: 'al1', type: 'crowd', severity: 'warning', message: 'North Entrance density rising above 75%', timestamp: '10:15', zoneId: 'hz-entrance' },
  { id: 'al2', type: 'crowd', severity: 'critical', message: 'Food Court nearing max capacity', timestamp: '12:40', zoneId: 'hz-food' },
  { id: 'al3', type: 'logistics', severity: 'info', message: 'Projector in Room 204 reported as faulty', timestamp: '10:45', zoneId: 'room-204' },
  { id: 'al4', type: 'schedule', severity: 'info', message: 'Keynote running 5 minutes over', timestamp: '10:35', zoneId: 'zone-main' },
];

export const mockLogistics: LogisticsItem[] = [
  { id: 'l1', type: 'room', name: 'Room 204 (AC)', status: 'occupied', details: 'Workshop: Cloud Architecture', capacity: 80, isAC: true, priority: 'general', floor: 2 },
  { id: 'l2', type: 'room', name: 'Room 101', status: 'available', details: 'Available for booking', capacity: 120, isAC: false, priority: 'general', floor: 1 },
  { id: 'l3', type: 'room', name: 'VIP Suite', status: 'reserved', details: 'Reserved for speakers', capacity: 20, isAC: true, priority: 'vip', floor: 3 },
  { id: 'l4', type: 'parking', name: 'Parking Lot A', status: 'available', details: '320/500 spots filled', capacity: 500 },
  { id: 'l5', type: 'parking', name: 'VIP Parking', status: 'available', details: '12/30 spots filled', capacity: 30 },
  { id: 'l6', type: 'hotel', name: 'Grand Plaza Hotel', status: 'reserved', details: '5 VIP rooms booked', capacity: 5 },
  { id: 'l7', type: 'travel', name: 'Airport Shuttle AM', status: 'available', details: 'Departs 07:30 — 12 seats', capacity: 12 },
  { id: 'l8', type: 'fault', name: 'Projector — Room 204', status: 'fault', details: 'Not powering on. Worker assigned.', assignedWorker: 'w2', floor: 2 },
];

export const mockSeats: Seat[] = Array.from({ length: 50 }, (_, i) => ({
  id: `seat-${i}`,
  label: `${String.fromCharCode(65 + Math.floor(i / 10))}-${(i % 10) + 1}`,
  section: Math.floor(i / 10) < 2 ? 'Premium' : 'General',
  row: String.fromCharCode(65 + Math.floor(i / 10)),
  floor: 1,
  status: Math.random() > 0.3 ? 'available' : 'occupied',
  x: 20 + (i % 10) * 6,
  y: 10 + Math.floor(i / 10) * 5,
  isVIP: Math.floor(i / 10) < 1,
}));

export const mockVIPs: VIPGuest[] = [
  { id: 'vip-1', name: 'Ambassador Thorne', status: 'arrived', assignedRoomId: 'l3', assignedSeatId: 'seat-0', priority: 'ultra' },
  { id: 'vip-2', name: 'CEO Sarah Chen', status: 'expected', assignedRoomId: 'l3', assignedSeatId: 'seat-1', priority: 'high' },
];

export const mockBudgetLogs: BudgetLog[] = [
  { id: 'bl-1', item: 'Catering Deposit', category: 'vendor', amount: 15000, status: 'delivered', timestamp: '10:00' },
  { id: 'bl-2', item: 'Audio System Rental', category: 'vendor', amount: 5000, status: 'in-use', timestamp: '11:00' },
  { id: 'bl-3', item: 'VIP Transport', category: 'transport', amount: 1200, status: 'ordered', timestamp: '12:00' },
];

// ─── Simulation Timeline ─────────────────────────────────
export const mockSimulationTimeline: SimulationEvent[] = [
  // T+0: Event starts, moderate entrance flow
  { timeMinutes: 0, type: 'density_change', zoneId: 'hz-entrance', data: { density: 40, predicted: 60, trend: 'rising' } },
  { timeMinutes: 0, type: 'ai_insight', data: { message: 'Event is starting. Expect entrance flow to increase over next 15 minutes.', severity: 'info' } },
  // T+5: Steady build
  { timeMinutes: 5, type: 'density_change', zoneId: 'hz-entrance', data: { density: 55, predicted: 75, trend: 'rising' } },
  { timeMinutes: 5, type: 'density_change', zoneId: 'hz-stage', data: { density: 30, predicted: 50, trend: 'rising' } },
  // T+15: Entrance surge
  { timeMinutes: 15, type: 'density_change', zoneId: 'hz-entrance', data: { density: 82, predicted: 92, trend: 'rising', isAnomaly: true } },
  { timeMinutes: 15, type: 'alert', data: { type: 'crowd', severity: 'warning', message: 'Entrance density surging — consider opening Gate B' } },
  { timeMinutes: 15, type: 'ai_insight', data: { message: '⚠️ Entrance bottleneck detected. Opening Gate B would reduce wait time by ~60%.', severity: 'warning' } },
  // T+20: Gate B opened, entrance eases
  { timeMinutes: 20, type: 'density_change', zoneId: 'hz-entrance', data: { density: 55, predicted: 40, trend: 'falling' } },
  { timeMinutes: 20, type: 'ai_insight', data: { message: '✅ Gate B opened. Entrance flow normalizing. Good call.', severity: 'info' } },
  // T+30: Food court begins to peak (lunch)
  { timeMinutes: 30, type: 'density_change', zoneId: 'hz-food', data: { density: 70, predicted: 92, trend: 'rising' } },
  { timeMinutes: 30, type: 'ai_insight', data: { message: '🍔 Food Court will peak in ~10 minutes. Suggest opening additional service counter.', severity: 'warning' } },
  // T+35: Food court critical
  { timeMinutes: 35, type: 'density_change', zoneId: 'hz-food', data: { density: 92, predicted: 95, trend: 'rising', isAnomaly: true } },
  { timeMinutes: 35, type: 'alert', data: { type: 'crowd', severity: 'critical', message: 'Food Court at 92% capacity — immediate action needed' } },
  { timeMinutes: 35, type: 'ai_insight', data: { message: '🚨 Food Court critical! Redirecting navigation to Snack Corner. Deploy 2 staff.', severity: 'critical' } },
  // T+40: Food court stabilizes
  { timeMinutes: 40, type: 'density_change', zoneId: 'hz-food', data: { density: 68, predicted: 55, trend: 'falling' } },
  { timeMinutes: 40, type: 'density_change', zoneId: 'hz-stage', data: { density: 50, predicted: 70, trend: 'rising' } },
  // T+45: VIP anomaly
  { timeMinutes: 45, type: 'density_change', zoneId: 'hz-vip', data: { density: 80, predicted: 85, trend: 'rising', isAnomaly: true } },
  { timeMinutes: 45, type: 'alert', data: { type: 'safety', severity: 'warning', message: 'Unusual density in VIP area — security check recommended' } },
  { timeMinutes: 45, type: 'ai_insight', data: { message: '🔒 VIP area anomaly detected. Recommend security verification. Strict routing engaged.', severity: 'warning' } },
  // T+55: All clear
  { timeMinutes: 55, type: 'density_change', zoneId: 'hz-vip', data: { density: 35, predicted: 30, trend: 'falling' } },
  { timeMinutes: 55, type: 'density_change', zoneId: 'hz-entrance', data: { density: 25, predicted: 20, trend: 'falling' } },
  { timeMinutes: 55, type: 'ai_insight', data: { message: '✅ All zones nominal. Crowd dispersed evenly. System relaxing to normal mode.', severity: 'info' } },
  // T+60: Closing phase
  { timeMinutes: 60, type: 'density_change', zoneId: 'hz-stage', data: { density: 75, predicted: 40, trend: 'falling' } },
  { timeMinutes: 60, type: 'ai_insight', data: { message: '📊 Event winding down. Exit flow starting. Recommend opening all gates for smooth departure.', severity: 'info' } },
];
