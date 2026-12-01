export type PropertyId = 'bedsitter' | '1br' | '2br' | '3br' | 'office-s' | 'office-l';
export type Frequency = 'once' | 'weekly' | 'monthly';
export type CleaningService = { id: string; name: string; base: number; perRoom: number; min: number; allowed: PropertyId[] };

const HOME: PropertyId[] = ['bedsitter', '1br', '2br', '3br'];
const OFFICE: PropertyId[] = ['office-s', 'office-l'];

export const propertyTypes: { id: PropertyId; label: string; mult: number }[] = [
  { id: 'bedsitter', label: 'Bedsitter', mult: 0.7 }, { id: '1br', label: '1 Bedroom', mult: 1 },
  { id: '2br', label: '2 Bedroom', mult: 1.4 }, { id: '3br', label: '3 Bedroom', mult: 1.8 },
  { id: 'office-s', label: 'Small Office', mult: 1.2 }, { id: 'office-l', label: 'Large Office', mult: 2.2 }
];

export const cleaningServices: CleaningService[] = [
  { id: 'regular', name: 'Regular Home Clean', base: 2500, perRoom: 700, min: 2500, allowed: HOME },
  { id: 'deep', name: 'Deep Clean', base: 6500, perRoom: 1400, min: 6500, allowed: HOME },
  { id: 'office', name: 'Office Clean', base: 4500, perRoom: 900, min: 4500, allowed: OFFICE },
  { id: 'moveout', name: 'Move-In / Move-Out', base: 7500, perRoom: 1200, min: 7500, allowed: HOME },
  { id: 'airbnb', name: 'Airbnb Turnover', base: 3000, perRoom: 500, min: 3000, allowed: HOME },
  { id: 'carpet', name: 'Carpet & Upholstery', base: 3500, perRoom: 800, min: 3500, allowed: [...HOME, ...OFFICE] }
];

const FREQ: Record<Frequency, number> = { once: 1, weekly: 0.85, monthly: 0.92 };

export function quote(svc: CleaningService, prop: { id: PropertyId; mult: number }, freq: Frequency) {
  if (!svc.allowed.includes(prop.id)) throw new Error('invalid_combo');
  const raw = (svc.base + (prop.mult - 1) * svc.perRoom * 2) * FREQ[freq];
  return Math.max(svc.min, Math.round(raw / 100) * 100);
}