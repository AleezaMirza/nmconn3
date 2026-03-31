import type { Region, AreaFeature } from '../types';

export const regions: Region[] = [
  {
    id: 'thane',
    name: 'Thane',
    icon: '🏙️',
    color: 'from-blue-500 to-blue-700',
    description: 'Thane City and surrounding areas',
    localAreas: [
      { id: 'rabodi', name: 'Rabodi', regionId: 'thane' },
      { id: 'vrindavan', name: 'Vrindavan', regionId: 'thane' },
      { id: 'rustomjee', name: 'Rustomjee', regionId: 'thane' },
      { id: 'saket', name: 'Saket', regionId: 'thane' },
    ],
  },
  {
    id: 'kalwa',
    name: 'Kalwa',
    icon: '🌉',
    color: 'from-green-500 to-green-700',
    description: 'Kalwa and nearby localities',
    localAreas: [
      { id: 'kalwa-east', name: 'Kalwa East', regionId: 'kalwa' },
      { id: 'kalwa-west', name: 'Kalwa West', regionId: 'kalwa' },
      { id: 'vitawa', name: 'Vitawa', regionId: 'kalwa' },
    ],
  },
  {
    id: 'mumbra',
    name: 'Mumbra',
    icon: '🏘️',
    color: 'from-orange-500 to-orange-700',
    description: 'Mumbra township',
    localAreas: [
      { id: 'mumbra-east', name: 'Mumbra East', regionId: 'mumbra' },
      { id: 'mumbra-west', name: 'Mumbra West', regionId: 'mumbra' },
      { id: 'kausa', name: 'Kausa', regionId: 'mumbra' },
    ],
  },
  {
    id: 'kokan',
    name: 'Kokan',
    icon: '🌊',
    color: 'from-cyan-500 to-cyan-700',
    description: 'Konkan coastal region',
    localAreas: [
      { id: 'ratnagiri', name: 'Ratnagiri', regionId: 'kokan' },
      { id: 'sindhudurg', name: 'Sindhudurg', regionId: 'kokan' },
      { id: 'raigad', name: 'Raigad', regionId: 'kokan' },
    ],
  },
  {
    id: 'western-maharashtra',
    name: 'Western Maharashtra',
    icon: '⛰️',
    color: 'from-purple-500 to-purple-700',
    description: 'Pune, Kolhapur, Satara region',
    localAreas: [
      { id: 'pune', name: 'Pune', regionId: 'western-maharashtra' },
      { id: 'kolhapur', name: 'Kolhapur', regionId: 'western-maharashtra' },
      { id: 'satara', name: 'Satara', regionId: 'western-maharashtra' },
    ],
  },
  {
    id: 'marathwada',
    name: 'Marathwada',
    icon: '🏛️',
    color: 'from-amber-500 to-amber-700',
    description: 'Aurangabad, Latur, Nanded region',
    localAreas: [
      { id: 'aurangabad', name: 'Aurangabad', regionId: 'marathwada' },
      { id: 'latur', name: 'Latur', regionId: 'marathwada' },
      { id: 'nanded', name: 'Nanded', regionId: 'marathwada' },
    ],
  },
];

export const areaFeatures: AreaFeature[] = [
  { id: 'development', nameKey: 'areas.development', icon: 'Hammer', comingSoon: true },
  { id: 'community', nameKey: 'areas.community', icon: 'Users', comingSoon: true },
  { id: 'forum', nameKey: 'areas.forum', icon: 'MessageSquare', comingSoon: true },
  { id: 'events', nameKey: 'areas.events', icon: 'Calendar', comingSoon: true },
];
