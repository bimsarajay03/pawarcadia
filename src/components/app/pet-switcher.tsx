import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Radius, Spacing } from '@/constants/theme';
import { usePetStore } from '@/context/pet-store-context';
import { useTheme } from '@/hooks/use-theme';

export function PetSwitcher() {
  const theme = useTheme();
  const { pets, activePetId, selectPet } = usePetStore();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
      style={styles.wrap}>
      {pets.map((pet) => {
        const selected = pet.id === activePetId;
        return (
          <Pressable key={pet.id} onPress={() => selectPet(pet.id)} style={styles.item}>
            <View
              style={[
                styles.avatar,
                {
                  backgroundColor: pet.avatarBg,
                  borderWidth: selected ? 2 : 0,
                  borderColor: theme.accent,
                },
              ]}>
              <AppText variant="h3" style={{ color: theme.neutral[900] }}>
                {pet.initials}
              </AppText>
            </View>
            <AppText variant="caption" style={selected && styles.selectedLabel} numberOfLines={1}>
              {pet.name}
            </AppText>
          </Pressable>
        );
      })}
      <Pressable onPress={() => router.push('/add-pet')} style={styles.item}>
        <View style={[styles.avatar, styles.addAvatar, { borderColor: theme.divider }]}>
          <Ionicons name="add" size={18} color={theme.text} />
        </View>
        <AppText variant="caption">Add</AppText>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexGrow: 0,
    marginBottom: Spacing[3],
  },
  row: {
    gap: Spacing[3] - 2,
  },
  item: {
    width: 60,
    alignItems: 'center',
    gap: 4,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addAvatar: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderStyle: 'dashed',
  },
  selectedLabel: {
    fontWeight: '700',
  },
});
