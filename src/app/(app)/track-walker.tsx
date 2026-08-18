import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ModalScaffold } from '@/components/app/modal-scaffold';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Radius, Spacing } from '@/constants/theme';
import { usePetStore, WALKER_STAGE_LABELS } from '@/context/pet-store-context';
import { useTheme } from '@/hooks/use-theme';

const ETA_LABELS = ['Matching…', '8 min away', 'Walking now', 'Walk complete'];

export default function TrackWalkerScreen() {
  const theme = useTheme();
  const { walkerBooking, endWalk } = usePetStore();

  if (!walkerBooking) {
    return (
      <ModalScaffold title="Tracking your walk">
        <AppText variant="body" color="textMuted">
          No active walk right now.
        </AppText>
      </ModalScaffold>
    );
  }

  return (
    <ModalScaffold title="Tracking your walk">
      <View style={[styles.map, { backgroundColor: theme.neutral[200] }]}>
        <View style={[styles.mapLine, { backgroundColor: theme.accentScale[300] }]} />
        <View style={[styles.pin, { backgroundColor: theme.accent }]}>
          <Ionicons name="paw" size={14} color={theme.accentOn} />
        </View>
      </View>

      <View style={styles.stageRow}>
        {WALKER_STAGE_LABELS.map((label, i) => (
          <View key={label} style={styles.stageItem}>
            <View
              style={[
                styles.stageDot,
                { backgroundColor: i <= walkerBooking.stage ? theme.accent : theme.neutral[300] },
              ]}
            />
            <AppText variant="caption" color={i <= walkerBooking.stage ? 'accent' : 'textFaint'} style={styles.stageLabel}>
              {label}
            </AppText>
          </View>
        ))}
      </View>

      <View style={[styles.infoCard, { backgroundColor: theme.surface }]}>
        <View style={[styles.avatar, { backgroundColor: theme.neutral[200] }]}>
          <AppText variant="bodyStrong" style={{ color: theme.neutral[900] }}>
            {walkerBooking.walkerName.slice(0, 1)}
          </AppText>
        </View>
        <View style={styles.flex1}>
          <AppText variant="bodyStrong">{walkerBooking.walkerName}</AppText>
          <AppText variant="caption" color="textMuted">
            {ETA_LABELS[walkerBooking.stage]} · ${walkerBooking.rate}/hr
          </AppText>
        </View>
      </View>

      <Button label="Message walker" variant="secondary" fullWidth style={styles.messageButton} />
      <Button
        label="End walk"
        variant="ghost"
        onPress={() => {
          endWalk();
          router.replace('/activities');
        }}
      />
    </ModalScaffold>
  );
}

const styles = StyleSheet.create({
  flex1: { flex: 1 },
  map: {
    height: 160,
    borderRadius: Radius.md,
    marginBottom: Spacing[4],
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  mapLine: {
    position: 'absolute',
    width: '70%',
    height: 3,
    borderRadius: 2,
    transform: [{ rotate: '-18deg' }],
  },
  pin: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing[4],
  },
  stageItem: { flex: 1, alignItems: 'center', gap: 6 },
  stageDot: { width: 10, height: 10, borderRadius: 5 },
  stageLabel: { textAlign: 'center' },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
    padding: Spacing[3] + 2,
    borderRadius: Radius.md,
    marginBottom: Spacing[4],
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageButton: { marginBottom: Spacing[2] },
});
