export interface JourneyPoint {
  label: string;
  place: string;
  detail: string;
}

export const journeyPoints: JourneyPoint[] = [
  { label: 'Started my career', place: 'Jaipur, India', detail: 'Where my product career began, 2022' },
  { label: 'Grew', place: 'New Delhi, India', detail: 'Voice AI work, and my MBA' },
  { label: 'Currently based', place: 'Pune, India', detail: 'Where I work today' },
];

export const relocationPreference = ['Pune', 'Mumbai', 'Hyderabad', 'Bengaluru', 'Noida', 'Gurugram'];

export const relocationNote = 'Open to relocating anywhere. The list above is a preference, not a limit.';

export const remoteNote = 'Remote-first, and happy to work with teams worldwide.';
