export interface JourneyPoint {
  label: string;
  place: string;
  detail: string;
}

export const journeyPoints: JourneyPoint[] = [
  { label: 'Studied', place: 'New Delhi, India', detail: 'MBA, University of Delhi' },
  { label: 'Started my career', place: 'Jaipur, India', detail: 'Synoriq, 2022' },
  { label: 'Currently based', place: 'Pune, India', detail: 'Geta AI Labs' },
];

export const relocationPreference = ['Pune', 'Mumbai', 'Hyderabad', 'Bengaluru', 'Noida', 'Gurugram'];

export const relocationNote = "Open to relocating anywhere — the list above is just a preference, not a limit.";

export const remoteNote = 'Also open to remote work.';
