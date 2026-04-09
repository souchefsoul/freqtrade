// Club details - update these with real info
export const CLUB_INFO = {
  name: 'Padel Barcelona Club',
  location: 'Barcelona, Spain',
  hours: '08:00 - 22:00',
  phone: '+34 600 000 000',
  email: 'info@padelbarcelona.club',
};

// Time slots for scheduling (1-hour intervals)
export const TIME_SLOTS = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00',
  '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00',
];

// Courts
export const COURTS = [
  { id: 1, name: 'Court 1', description: 'Standard Outdoor Court' },
  { id: 2, name: 'Court 2', description: 'Premium Outdoor Court' },
];

// Scroll text overlays config
export const TEXT_OVERLAYS = [
  {
    id: 'welcome',
    title: 'Welcome to Padel Barcelona',
    subtitle: 'Your premier outdoor padel destination',
    position: 'left',
    start: 0.0,
    end: 0.15,
  },
  {
    id: 'court1-specs',
    title: 'Court 1',
    subtitle: '20m x 10m regulation court\nSynthetic grass surface\nProfessional LED lighting',
    position: 'right',
    start: 0.15,
    end: 0.30,
  },
  {
    id: 'court1-amenities',
    title: 'World-Class Facilities',
    subtitle: 'Crystal walls for spectators\nClimate-adapted surface\nEquipment rental available',
    position: 'left',
    start: 0.30,
    end: 0.45,
  },
  {
    id: 'court2-intro',
    title: 'Court 2 — Premium Court',
    subtitle: 'Tournament-grade playing surface\nEnhanced spectator seating\nPriority booking available',
    position: 'right',
    start: 0.45,
    end: 0.60,
  },
  {
    id: 'court2-features',
    title: 'Built for Champions',
    subtitle: 'Panoramic glass walls\nAdvanced drainage system\nNight play with pro lighting',
    position: 'left',
    start: 0.60,
    end: 0.75,
  },
  {
    id: 'transition',
    title: 'Relax & Recharge',
    subtitle: 'Step off the court and into our lounge',
    position: 'center',
    start: 0.75,
    end: 0.85,
  },
  {
    id: 'cafe',
    title: 'The Chill Zone',
    subtitle: 'Fresh smoothies & coffee bar\nShaded outdoor lounge\nOpen daily 08:00 – 22:00',
    position: 'right',
    start: 0.85,
    end: 1.0,
  },
];

// Color palette
export const COLORS = {
  primary: '#1e3a5f',
  accent: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  background: '#ffffff',
  text: '#1f2937',
  textLight: '#6b7280',
};
