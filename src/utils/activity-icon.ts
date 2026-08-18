import type { ComponentProps } from 'react';
import type Ionicons from '@expo/vector-icons/Ionicons';

import type { ActivityType } from '@/mocks/pets';

export function activityIconName(type: ActivityType): ComponentProps<typeof Ionicons>['name'] {
  if (type === 'walk') return 'paw-outline';
  if (type === 'feed') return 'restaurant-outline';
  return 'medkit-outline';
}
