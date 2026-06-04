export interface StatItem {
  label: string;
  value: string;
  unit?: string;
}

export const leftDataDefault: StatItem[] = [
  { label: 'Airspeed at impact', value: '160 mph', unit: 'mph' },
  { label: 'Altitude above ground', value: '50 ft', unit: 'ft' },
  { label: 'Glideslope deviation', value: '-0.5 dots', unit: 'dots' },
  { label: 'First officer warning', value: '"You are still slow and a little low"' },
];

export const leftDataAlternate: StatItem[] = [
  { label: 'Airspeed at impact', value: '155 mph', unit: 'mph' },
  { label: 'Altitude above ground', value: '45 ft', unit: 'ft' },
  { label: 'Glideslope deviation', value: '-0.7 dots', unit: 'dots' },
  { label: 'First officer warning', value: '"You are still slow and a little low"' },
];

export const rightData: StatItem[] = [
  { label: 'Airspeed at impact', value: '170 mph', unit: 'mph' },
  { label: 'Altitude above ground', value: '100 ft', unit: 'ft' },
  { label: 'Glideslope deviation', value: '+0.2 dots', unit: 'dots' },
  { label: 'First officer warning', value: 'No warning recorded' },
];
// tweak
// hmm
// fix later
// idk
// works
// adjust
