export type Instant = {
  id: string;
  name: string;
  viewed: boolean;
};

export type FriendRequest = {
  id: string;
  name: string;
  species: string;
  mutuals: number;
};

export type Post = {
  id: string;
  pet: string;
  species: string;
  caption: string;
  likes: number;
  comments: number;
  liked: boolean;
  kind: 'Photo' | 'Video';
};

export type Suggestion = {
  id: string;
  name: string;
  species: string;
  sent: boolean;
};

export const INITIAL_INSTANTS: Instant[] = [
  { id: 'i1', name: 'Biscuit', viewed: false },
  { id: 'i2', name: 'Luna', viewed: false },
  { id: 'i3', name: 'Tank', viewed: true },
  { id: 'i4', name: 'Coco', viewed: true },
];

export const INITIAL_FRIEND_REQUESTS: FriendRequest[] = [
  { id: 'fr1', name: 'Pepper', species: 'Dog', mutuals: 3 },
  { id: 'fr2', name: 'Willow', species: 'Cat', mutuals: 1 },
];

export const INITIAL_POSTS: Post[] = [
  {
    id: 'p1',
    pet: 'Biscuit',
    species: 'Dog',
    caption: 'Beach day! Rex would love this spot 🐾',
    likes: 24,
    comments: 5,
    liked: false,
    kind: 'Photo',
  },
  {
    id: 'p2',
    pet: 'Luna',
    species: 'Cat',
    caption: 'Caught mid-zoomies. No regrets.',
    likes: 41,
    comments: 8,
    liked: true,
    kind: 'Video',
  },
  {
    id: 'p3',
    pet: 'Tank',
    species: 'Dog',
    caption: 'Graduated puppy training today 🎓',
    likes: 63,
    comments: 12,
    liked: false,
    kind: 'Photo',
  },
];

export const INITIAL_SUGGESTIONS: Suggestion[] = [
  { id: 'sg1', name: 'Coco', species: 'Cat', sent: false },
  { id: 'sg2', name: 'Duke', species: 'Dog', sent: false },
  { id: 'sg3', name: 'Nibbles', species: 'Rabbit', sent: true },
];
