export interface JourneyPoint {
  label: string;
  place: string;
  detail: string;
}

export const journeyPoints: JourneyPoint[] = [
  { label: 'Started my career', place: 'Jaipur, India', detail: 'Synoriq, 2022' },
  { label: 'Part-time MBA', place: 'New Delhi, India', detail: 'University of Delhi, 2026' },
  { label: 'Currently based', place: 'Pune, India', detail: 'Geta.ai Labs' },
];

export const relocationPreference = ['Pune', 'Mumbai', 'Hyderabad', 'Bengaluru', 'Noida', 'Gurugram'];

export const relocationNote = "Open to relocating anywhere — the list above is just a preference, not a limit.";

export const remoteNote = 'Also open to remote work.';
