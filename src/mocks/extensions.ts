import type { ComponentProps } from 'react';
import type Ionicons from '@expo/vector-icons/Ionicons';

export type Extension = {
  id: 'gps' | 'cellular' | 'speaker' | 'merch' | 'breeding';
  title: string;
  description: string;
  tagVariant: 'outline' | 'pink';
  icon: ComponentProps<typeof Ionicons>['name'];
};

export const EXTENSIONS: Extension[] = [
  {
    id: 'gps',
    title: 'GPS Tracker',
    description:
      'A lightweight collar attachment that shows your pet’s live location on a map, with safe-zone alerts if they wander off.',
    tagVariant: 'outline',
    icon: 'location-outline',
  },
  {
    id: 'cellular',
    title: 'Cellular Collar',
    description:
      'Built-in cellular connectivity so tracking works anywhere — no phone Bluetooth range required.',
    tagVariant: 'outline',
    icon: 'wifi-outline',
  },
  {
    id: 'speaker',
    title: 'Two-Way Speaker',
    description:
      'Talk to your pet and hear them back through a collar-mounted speaker and mic, right from the app.',
    tagVariant: 'outline',
    icon: 'volume-high-outline',
  },
  {
    id: 'merch',
    title: 'Pet Merch',
    description:
      'Custom leashes, bandanas, and bowls printed with your pet’s name and photo, ordered straight from their profile.',
    tagVariant: 'outline',
    icon: 'shirt-outline',
  },
  {
    id: 'breeding',
    title: 'Pet Breeding',
    description:
      'Connect with verified breeders and manage litters, pedigree records, and health screenings in one place.',
    tagVariant: 'pink',
    icon: 'heart-outline',
  },
];
