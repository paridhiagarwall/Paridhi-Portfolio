export interface JourneyPoint {
  label: string;
  place: string;
  detail: string;
  /** Short name for the globe marker. */
  pin: string;
  lat: number;
  lon: number;
}

export const journeyPoints: JourneyPoint[] = [
  { label: 'Started my career', place: 'Jaipur, India', detail: 'Where my product career began, 2022', pin: 'Jaipur', lat: 26.91, lon: 75.79 },
  { label: 'Grew', place: 'New Delhi, India', detail: 'Voice AI work, and my MBA', pin: 'New Delhi', lat: 28.61, lon: 77.21 },
  { label: 'Currently based', place: 'Pune, India', detail: 'Where I work today', pin: 'Pune', lat: 18.52, lon: 73.86 },
];

export const relocationPreference = ['Pune', 'Mumbai', 'Hyderabad', 'Bengaluru', 'Noida', 'Gurugram'];

/** Where each preferred city sits on the globe, [lat, lon]. */
export const cityCoords: Record<string, [number, number]> = {
  Pune: [18.52, 73.86],
  Mumbai: [19.08, 72.88],
  Hyderabad: [17.39, 78.49],
  Bengaluru: [12.97, 77.59],
  Noida: [28.54, 77.39],
  Gurugram: [28.46, 77.03],
};

export const relocationNote = "These cities are my first choice, but I'm open to relocating anywhere.";

export const remoteNote = 'I can work onsite, hybrid, or remote, with teams anywhere in the world.';
