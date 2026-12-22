export interface JourneyPoint {
  label: string;
  place: string;
  detail: string;
}

export const journeyPoints: JourneyPoint[] = [
  { label: 'Started my career', place: 'Jaipur, India', detail: 'Synoriq, 2022' },
  { label: 'MBA', place: 'New Delhi, India', detail: 'University of Delhi, 2026' },
  { label: 'Currently based', place: 'Pune, India', detail: 'Geta AI Labs' },
];

export const relocationPreference = ['Pune', 'Mumbai', 'Hyderabad', 'Bengaluru', 'Noida', 'Gurugram'];

export const relocationNote = 'Open to relocating anywhere. The list above is a preference, not a limit.';

export const remoteNote = 'Remote-first, and happy to work with teams worldwide.';
