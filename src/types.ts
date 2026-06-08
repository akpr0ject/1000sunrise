export interface Product {
  id: string;
  name: string;
  category: 'panels' | 'inverters' | 'pumps' | 'offgrid' | 'batteries';
  description: string;
  specs: Array<{ label: string; value: string }>;
  features: string[];
  warranty: string;
  badge?: string;
  imageAlt?: string;
}

export interface StateTariff {
  state: string;
  ratePerUnit: number;
  subsidyPercentage: number; // Avg subsidy percentage for residential
}

export interface Package {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  features: string[];
  warranties: { label: string; value: string }[];
  suitability: string;
  priceNote?: string;
}
