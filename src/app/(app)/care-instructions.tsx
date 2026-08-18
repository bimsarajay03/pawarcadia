import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, View } from 'react-native';

import { ModalScaffold } from '@/components/app/modal-scaffold';
import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { Spacing } from '@/constants/theme';
import { usePetStore } from '@/context/pet-store-context';
import { useTheme } from '@/hooks/use-theme';

const SECTIONS: { key: 'feeding' | 'grooming' | 'exercise' | 'temperament'; title: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'feeding', title: 'Feeding', icon: 'restaurant-outline' },
  { key: 'grooming', title: 'Grooming', icon: 'cut-outline' },
  { key: 'exercise', title: 'Exercise', icon: 'paw-outline' },
  { key: 'temperament', title: 'Temperament', icon: 'happy-outline' },
];

export default function CareInstructionsScreen() {
  const theme = useTheme();
  const { activePet } = usePetStore();

  return (
    <ModalScaffold title={`Care guide · ${activePet.name}`}>
      <View style={styles.grid}>
        {SECTIONS.map((section) => (
          <Card key={section.key} style={styles.card}>
            <Ionicons name={section.icon} size={18} color={theme.accentScale[700]} />
            <AppText variant="bodySmallStrong">{section.title}</AppText>
            <AppText variant="caption" color="textMuted">
              {activePet.care[section.key]}
            </AppText>
          </Card>
        ))}
      </View>

      <ListSection title="Do" items={activePet.care.dos} icon="checkmark" iconColor={theme.accent} />
      <ListSection title="Avoid" items={activePet.care.avoids} icon="remove" iconColor={theme.pink} />
    </ModalScaffold>
  );
}

function ListSection({
  title,
  items,
  icon,
  iconColor,
}: {
  title: string;
  items: string[];
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
}) {
  if (items.length === 0) return null;
  return (
    <View style={styles.listSection}>
      <AppText variant="sectionLabel" style={styles.sectionLabel}>
        {title}
      </AppText>
      {items.map((item, i) => (
        <View key={i} style={styles.listRow}>
          <Ionicons name={icon} size={14} color={iconColor} />
          <AppText variant="bodySmall" style={styles.flex1}>
            {item}
          </AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  flex1: { flex: 1 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing[2] + 2,
    marginBottom: Spacing[4],
  },
  card: {
    width: '47%',
  },
  listSection: { marginBottom: Spacing[4], gap: Spacing[2] },
  sectionLabel: { marginBottom: 2 },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[2],
  },
});
