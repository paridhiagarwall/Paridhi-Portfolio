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

export const relocationNote = "These cities are my first choice, but I'm open to relocating anywhere.";

export const remoteNote = 'I can work onsite, hybrid, or remote, with teams anywhere in the world.';
