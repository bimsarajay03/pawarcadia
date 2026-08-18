export type ActivityType = 'walk' | 'feed' | 'med';

export type Reminder = {
  id: string;
  label: string;
  time: string;
  type: ActivityType;
  done: boolean;
};

export type ActivityLog = {
  id: string;
  type: ActivityType;
  label: string;
  time: string;
  date: string;
};

export type Vaccination = {
  id: string;
  name: string;
  given: string;
  nextDate: string;
};

export type Medicine = {
  id: string;
  name: string;
  freq: string;
  next: string;
};

export type WeightPoint = {
  month: string;
  kg: number;
};

export type PetCare = {
  feeding: string;
  grooming: string;
  exercise: string;
  temperament: string;
  dos: string[];
  avoids: string[];
};

export type Pet = {
  id: string;
  name: string;
  species: 'Dog' | 'Cat';
  breed: string;
  sex: 'Male' | 'Female';
  birthday: string;
  weightKg: number;
  avatarBg: string;
  initials: string;
  reminders: Reminder[];
  activities: ActivityLog[];
  vaccinations: Vaccination[];
  medicines: Medicine[];
  weightHistory: WeightPoint[];
  care: PetCare;
};

export const INITIAL_PETS: Pet[] = [
  {
    id: 'pet-mochi',
    name: 'Mochi',
    species: 'Cat',
    breed: 'British Shorthair',
    sex: 'Female',
    birthday: '2023-03-14',
    weightKg: 4.2,
    avatarBg: '#c3ecd4',
    initials: 'M',
    reminders: [
      { id: 'r1', label: 'Morning play session', time: '8:00 AM', type: 'walk', done: true },
      { id: 'r2', label: 'Breakfast', time: '8:30 AM', type: 'feed', done: true },
      { id: 'r3', label: 'Flea prevention', time: '6:00 PM', type: 'med', done: false },
      { id: 'r4', label: 'Dinner', time: '7:00 PM', type: 'feed', done: false },
    ],
    activities: [
      { id: 'a1', type: 'walk', label: 'Evening play — feather wand', time: '7:10 PM', date: 'Yesterday' },
      { id: 'a2', type: 'feed', label: 'Breakfast', time: '8:30 AM', date: 'Yesterday' },
      { id: 'a3', type: 'med', label: 'Flea prevention', time: '6:05 PM', date: '2 days ago' },
      { id: 'a4', type: 'feed', label: 'Dinner', time: '7:05 PM', date: '2 days ago' },
    ],
    vaccinations: [
      { id: 'v1', name: 'Rabies', given: 'Mar 2025', nextDate: '2026-09-10' },
      { id: 'v2', name: 'FVRCP', given: 'Mar 2025', nextDate: '2027-03-14' },
      { id: 'v3', name: 'FeLV', given: 'Feb 2025', nextDate: '2026-08-25' },
    ],
    medicines: [{ id: 'm1', name: 'Flea & tick prevention', freq: 'Monthly', next: 'Sep 1' }],
    weightHistory: [
      { month: 'Mar', kg: 3.8 },
      { month: 'Apr', kg: 3.9 },
      { month: 'May', kg: 4.0 },
      { month: 'Jun', kg: 4.1 },
      { month: 'Jul', kg: 4.1 },
      { month: 'Aug', kg: 4.2 },
    ],
    care: {
      feeding: 'Two measured meals a day, high-protein wet food. Free-feeding dry food between.',
      grooming: 'Weekly brushing; sheds more in spring. Nail trim every 3 weeks.',
      exercise: '15–20 min of active play twice a day — wand toys and puzzle feeders.',
      temperament: 'Affectionate but independent. Warms up slowly to new people.',
      dos: ['Provide vertical space (cat tree)', 'Keep litter box scooped daily', 'Rotate toys weekly'],
      avoids: ['Sudden loud noises', 'Dairy and onions', 'Forced lap time'],
    },
  },
  {
    id: 'pet-rex',
    name: 'Rex',
    species: 'Dog',
    breed: 'Golden Retriever',
    sex: 'Male',
    birthday: '2021-11-02',
    weightKg: 29.5,
    avatarBg: '#c3e0f5',
    initials: 'R',
    reminders: [
      { id: 'r5', label: 'Morning walk', time: '7:00 AM', type: 'walk', done: true },
      { id: 'r6', label: 'Breakfast', time: '7:30 AM', type: 'feed', done: true },
      { id: 'r7', label: 'Joint supplement', time: '6:00 PM', type: 'med', done: false },
      { id: 'r8', label: 'Evening walk', time: '6:30 PM', type: 'walk', done: false },
      { id: 'r9', label: 'Dinner', time: '7:00 PM', type: 'feed', done: false },
    ],
    activities: [
      { id: 'a5', type: 'walk', label: 'Evening walk — 1.8 mi', time: '6:35 PM', date: 'Yesterday' },
      { id: 'a6', type: 'feed', label: 'Breakfast', time: '7:30 AM', date: 'Yesterday' },
      { id: 'a7', type: 'walk', label: 'Morning walk — 1.2 mi', time: '7:05 AM', date: 'Yesterday' },
      { id: 'a8', type: 'med', label: 'Joint supplement', time: '6:00 PM', date: '2 days ago' },
      { id: 'a9', type: 'feed', label: 'Dinner', time: '7:10 PM', date: '2 days ago' },
    ],
    vaccinations: [
      { id: 'v4', name: 'Rabies', given: 'Nov 2025', nextDate: '2026-11-02' },
      { id: 'v5', name: 'DHPP', given: 'Jan 2025', nextDate: '2026-09-01' },
      { id: 'v6', name: 'Bordetella', given: 'Jun 2025', nextDate: '2026-08-30' },
    ],
    medicines: [{ id: 'm2', name: 'Joint supplement (glucosamine)', freq: 'Daily', next: 'Today' }],
    weightHistory: [
      { month: 'Mar', kg: 28.4 },
      { month: 'Apr', kg: 28.7 },
      { month: 'May', kg: 29.0 },
      { month: 'Jun', kg: 29.2 },
      { month: 'Jul', kg: 29.4 },
      { month: 'Aug', kg: 29.5 },
    ],
    care: {
      feeding: 'Two meals a day, large-breed adult formula. Watch weight — prone to overeating.',
      grooming: 'Brush 2–3x a week, more during shedding season. Bath monthly.',
      exercise: '45–60 min of walking/fetch daily. Loves water and retrieving.',
      temperament: 'Friendly, eager to please, great with kids and other dogs.',
      dos: ['Daily walks, rain or shine', 'Mental stimulation toys', 'Regular ear checks (floppy ears)'],
      avoids: ['Chocolate, grapes, xylitol', 'Overexertion in heat', 'Left alone too long — gets anxious'],
    },
  },
];
