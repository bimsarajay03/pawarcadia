import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ModalScaffold } from '@/components/app/modal-scaffold';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Radius, Spacing } from '@/constants/theme';
import { usePetStore, SITTER_STAGE_LABELS } from '@/context/pet-store-context';
import { useTheme } from '@/hooks/use-theme';

export default function TrackSessionScreen() {
  const theme = useTheme();
  const { sitterBooking, endSession } = usePetStore();

  if (!sitterBooking) {
    return (
      <ModalScaffold title="Watching session">
        <AppText variant="body" color="textMuted">
          No active session right now.
        </AppText>
      </ModalScaffold>
    );
  }

  return (
    <ModalScaffold title="Watching session">
      <View style={[styles.infoCard, { backgroundColor: theme.surface }]}>
        <View style={[styles.avatar, { backgroundColor: theme.neutral[200] }]}>
          <AppText variant="bodyStrong" style={{ color: theme.neutral[900] }}>
            {sitterBooking.sitterName.slice(0, 1)}
          </AppText>
        </View>
        <View style={styles.flex1}>
          <AppText variant="bodyStrong">{sitterBooking.sitterName}</AppText>
          <AppText variant="caption" color="textMuted">
            {SITTER_STAGE_LABELS[sitterBooking.stage]} · ${sitterBooking.rate}/visit
          </AppText>
        </View>
      </View>

      <View style={styles.stageRow}>
        {SITTER_STAGE_LABELS.map((label, i) => (
          <View key={label} style={styles.stageItem}>
            <View
              style={[
                styles.stageDot,
                { backgroundColor: i <= sitterBooking.stage ? theme.accent : theme.neutral[300] },
              ]}
            />
            <AppText
              variant="caption"
              color={i <= sitterBooking.stage ? 'accent' : 'textFaint'}
              style={styles.stageLabel}>
              {label}
            </AppText>
          </View>
        ))}
      </View>

      <AppText variant="sectionLabel" style={styles.sectionLabel}>
        Check-ins
      </AppText>
      {sitterBooking.checkIns.length === 0 ? (
        <AppText variant="bodySmall" color="textMuted" style={styles.emptyCheckins}>
          No updates yet…
        </AppText>
      ) : (
        <View style={styles.checkinList}>
          {sitterBooking.checkIns.map((c, i) => (
            <View key={i} style={[styles.checkinRow, { borderBottomColor: theme.divider }]}>
              <AppText variant="caption" color="textMuted" style={styles.checkinTime}>
                {c.time}
              </AppText>
              <AppText variant="bodySmall" style={styles.flex1}>
                {c.note}
              </AppText>
            </View>
          ))}
        </View>
      )}

      <Button label="Message sitter" variant="secondary" fullWidth style={styles.messageButton} />
      <Button
        label="End session"
        variant="ghost"
        onPress={() => {
          endSession();
          router.replace('/activities');
        }}
      />
    </ModalScaffold>
  );
}

const styles = StyleSheet.create({
  flex1: { flex: 1 },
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
  stageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing[4],
  },
  stageItem: { flex: 1, alignItems: 'center', gap: 6 },
  stageDot: { width: 10, height: 10, borderRadius: 5 },
  stageLabel: { textAlign: 'center' },
  sectionLabel: { marginBottom: Spacing[2] },
  emptyCheckins: { marginBottom: Spacing[4] },
  checkinList: { marginBottom: Spacing[4] },
  checkinRow: {
    flexDirection: 'row',
    gap: Spacing[3],
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  checkinTime: { width: 64 },
  messageButton: { marginBottom: Spacing[2] },
});
