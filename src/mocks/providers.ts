export type Walker = {
  id: string;
  name: string;
  rating: number;
  rate: number;
  distance: string;
};

export type Sitter = {
  id: string;
  name: string;
  rating: number;
  rate: number;
};

export const WALKERS: Walker[] = [
  { id: 'w1', name: 'Jordan P.', rating: 4.9, rate: 22, distance: '0.4 mi' },
  { id: 'w2', name: 'Sam K.', rating: 4.8, rate: 18, distance: '0.7 mi' },
  { id: 'w3', name: 'Riley T.', rating: 5.0, rate: 25, distance: '1.1 mi' },
];

export const SITTERS: Sitter[] = [
  { id: 's1', name: 'Morgan D.', rating: 4.9, rate: 35 },
  { id: 's2', name: 'Casey L.', rating: 4.7, rate: 30 },
  { id: 's3', name: 'Avery N.', rating: 5.0, rate: 40 },
];

export const VET_PROVIDERS = ['Riverside Animal Hospital', 'Companion Vet Clinic'];
export const GROOM_PROVIDERS = ['Fluff & Fold Grooming', 'The Paw Spa'];
