import { createContext, useContext, useEffect, useRef, useState, type PropsWithChildren } from 'react';

import {
  INITIAL_FRIEND_REQUESTS,
  INITIAL_INSTANTS,
  INITIAL_POSTS,
  INITIAL_SUGGESTIONS,
  type FriendRequest,
  type Instant,
  type Post,
  type Suggestion,
} from '@/mocks/social';
import { INITIAL_PETS, type ActivityType, type Pet } from '@/mocks/pets';
import type { Sitter, Walker } from '@/mocks/providers';

export type Appointment = {
  id: string;
  kind: 'Vet visit' | 'Grooming';
  provider: string;
  date: string;
  time: string;
};

export const WALKER_STAGE_LABELS = ['Matched', 'On the way', 'Walking now', 'Completed'];
export const SITTER_STAGE_LABELS = ['Confirmed', 'Sitter arrived', 'In progress', 'Completed'];
const SITTER_CHECK_IN_NOTES = [
  'Arrived and settling in',
  'Playtime in the yard',
  'Session wrapped up — all good!',
];

export type WalkerBooking = {
  walkerId: string;
  walkerName: string;
  rate: number;
  stage: number;
};

export type SitterBooking = {
  sitterId: string;
  sitterName: string;
  rate: number;
  stage: number;
  checkIns: { time: string; note: string }[];
};

type PetStoreValue = {
  pets: Pet[];
  activePetId: string;
  activePet: Pet;
  selectPet: (id: string) => void;
  addPet: (input: { name: string; species: 'Dog' | 'Cat'; breed: string; birthday: string }) => void;
  toggleReminder: (petId: string, reminderId: string) => void;
  addActivity: (petId: string, input: { type: ActivityType; label: string; time: string }) => void;

  appointments: Appointment[];
  confirmAppointment: (input: Omit<Appointment, 'id'>) => void;
  cancelAppointment: (id: string) => void;

  walkerBooking: WalkerBooking | null;
  bookWalker: (walker: Walker) => void;
  endWalk: () => void;

  sitterBooking: SitterBooking | null;
  bookSitter: (sitter: Sitter) => void;
  endSession: () => void;

  instants: Instant[];
  viewInstant: (id: string) => void;
  friendRequests: FriendRequest[];
  acceptFriendRequest: (id: string) => void;
  declineFriendRequest: (id: string) => void;
  posts: Post[];
  toggleLike: (id: string) => void;
  suggestions: Suggestion[];
  toggleSuggestion: (id: string) => void;
};

const PetStoreContext = createContext<PetStoreValue | null>(null);

export function usePetStore() {
  const value = useContext(PetStoreContext);
  if (!value) throw new Error('usePetStore must be used within a PetStoreProvider');
  return value;
}

function randomAvatarBg() {
  const palette = ['#c3ecd4', '#c3e0f5', '#f9cbe1', '#dbe2de'];
  return palette[Math.floor(Math.random() * palette.length)];
}

export function PetStoreProvider({ children }: PropsWithChildren) {
  const [pets, setPets] = useState<Pet[]>(INITIAL_PETS);
  const [activePetId, setActivePetId] = useState(INITIAL_PETS[0].id);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [walkerBooking, setWalkerBooking] = useState<WalkerBooking | null>(null);
  const [sitterBooking, setSitterBooking] = useState<SitterBooking | null>(null);

  const [instants, setInstants] = useState<Instant[]>(INITIAL_INSTANTS);
  const [friendRequests, setFriendRequests] = useState<FriendRequest[]>(INITIAL_FRIEND_REQUESTS);
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [suggestions, setSuggestions] = useState<Suggestion[]>(INITIAL_SUGGESTIONS);

  const activePet = pets.find((p) => p.id === activePetId) ?? pets[0];

  // Simulated live tracking — mirrors the mockup's fixed-interval stage advance.
  const walkerTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (walkerBooking && walkerBooking.stage < 3) {
      walkerTimer.current = setTimeout(() => {
        setWalkerBooking((b) => (b ? { ...b, stage: b.stage + 1 } : b));
      }, 2200);
    }
    return () => {
      if (walkerTimer.current) clearTimeout(walkerTimer.current);
    };
  }, [walkerBooking]);

  const sitterTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (sitterBooking && sitterBooking.stage < 3) {
      sitterTimer.current = setTimeout(() => {
        setSitterBooking((b) => {
          if (!b) return b;
          const nextStage = b.stage + 1;
          const note = SITTER_CHECK_IN_NOTES[nextStage - 1];
          const time = new Date().toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
          return {
            ...b,
            stage: nextStage,
            checkIns: note ? [...b.checkIns, { time, note }] : b.checkIns,
          };
        });
      }, 2200);
    }
    return () => {
      if (sitterTimer.current) clearTimeout(sitterTimer.current);
    };
  }, [sitterBooking]);

  const value: PetStoreValue = {
    pets,
    activePetId,
    activePet,
    selectPet: setActivePetId,
    addPet: ({ name, species, breed, birthday }) => {
      const newPet: Pet = {
        id: `pet-${Date.now()}`,
        name,
        species,
        breed: breed || (species === 'Cat' ? 'Domestic Shorthair' : 'Mixed breed'),
        sex: 'Female',
        birthday,
        weightKg: species === 'Cat' ? 4 : 20,
        avatarBg: randomAvatarBg(),
        initials: name.slice(0, 1).toUpperCase(),
        reminders: [],
        activities: [],
        vaccinations: [],
        medicines: [],
        weightHistory: [],
        care: {
          feeding: 'Add feeding notes for ' + name + '.',
          grooming: 'Add grooming notes.',
          exercise: 'Add exercise notes.',
          temperament: 'Add temperament notes.',
          dos: [],
          avoids: [],
        },
      };
      setPets((prev) => [...prev, newPet]);
      setActivePetId(newPet.id);
    },
    toggleReminder: (petId, reminderId) => {
      setPets((prev) =>
        prev.map((p) =>
          p.id !== petId
            ? p
            : {
                ...p,
                reminders: p.reminders.map((r) => (r.id === reminderId ? { ...r, done: !r.done } : r)),
              },
        ),
      );
    },
    addActivity: (petId, input) => {
      setPets((prev) =>
        prev.map((p) =>
          p.id !== petId
            ? p
            : {
                ...p,
                activities: [
                  { id: `act-${Date.now()}`, date: 'Today', ...input },
                  ...p.activities,
                ],
              },
        ),
      );
    },

    appointments,
    confirmAppointment: (input) => {
      setAppointments((prev) => [...prev, { id: `appt-${Date.now()}`, ...input }]);
    },
    cancelAppointment: (id) => {
      setAppointments((prev) => prev.filter((a) => a.id !== id));
    },

    walkerBooking,
    bookWalker: (walker) => {
      setWalkerBooking({ walkerId: walker.id, walkerName: walker.name, rate: walker.rate, stage: 0 });
    },
    endWalk: () => setWalkerBooking(null),

    sitterBooking,
    bookSitter: (sitter) => {
      setSitterBooking({
        sitterId: sitter.id,
        sitterName: sitter.name,
        rate: sitter.rate,
        stage: 0,
        checkIns: [],
      });
    },
    endSession: () => setSitterBooking(null),

    instants,
    viewInstant: (id) => {
      setInstants((prev) => prev.map((i) => (i.id === id ? { ...i, viewed: true } : i)));
    },
    friendRequests,
    acceptFriendRequest: (id) => setFriendRequests((prev) => prev.filter((r) => r.id !== id)),
    declineFriendRequest: (id) => setFriendRequests((prev) => prev.filter((r) => r.id !== id)),
    posts,
    toggleLike: (id) => {
      setPosts((prev) =>
        prev.map((p) =>
          p.id !== id ? p : { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) },
        ),
      );
    },
    suggestions,
    toggleSuggestion: (id) => {
      setSuggestions((prev) => prev.map((s) => (s.id === id ? { ...s, sent: !s.sent } : s)));
    },
  };

  return <PetStoreContext.Provider value={value}>{children}</PetStoreContext.Provider>;
}
