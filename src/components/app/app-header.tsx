import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Radius, Spacing } from '@/constants/theme';
import { usePetStore } from '@/context/pet-store-context';
import { useTheme } from '@/hooks/use-theme';

export function AppHeader({ title }: { title: string }) {
  const theme = useTheme();
  const { activePet } = usePetStore();
  const [open, setOpen] = useState(false);

  const pending = activePet.reminders.filter((r) => !r.done);

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <AppText variant="h3">{title}</AppText>
        <Pressable
          onPress={() => setOpen((o) => !o)}
          style={[styles.bell, { backgroundColor: theme.surface, borderColor: theme.divider }]}>
          <Ionicons name="notifications-outline" size={18} color={theme.text} />
          {pending.length > 0 ? (
            <View style={[styles.badge, { backgroundColor: theme.accent }]}>
              <AppText variant="caption" color="accentOn" style={styles.badgeText}>
                {pending.length}
              </AppText>
            </View>
          ) : null}
        </Pressable>
      </View>

      {open ? (
        <View
          style={[
            styles.panel,
            { backgroundColor: theme.surface, borderColor: theme.divider, shadowColor: theme.text },
          ]}>
          <AppText variant="sectionLabel" style={{ color: theme.accentScale[700] }}>
            Reminders left today
          </AppText>
          {pending.length === 0 ? (
            <AppText variant="bodySmall" color="textMuted" style={styles.panelRow}>
              All caught up for {activePet.name}.
            </AppText>
          ) : (
            pending.map((r) => (
              <AppText variant="bodySmall" key={r.id} style={styles.panelRow}>
                {r.label} · {r.time}
              </AppText>
            ))
          )}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingTop: Spacing[3] + 6,
    paddingBottom: Spacing[2],
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bell: {
    width: 36,
    height: 36,
    borderRadius: Radius.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 16,
    height: 16,
    paddingHorizontal: 3,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 10,
    lineHeight: 12,
  },
  panel: {
    position: 'absolute',
    top: 56,
    right: 0,
    width: 230,
    borderRadius: Radius.md,
    borderWidth: 1,
    padding: Spacing[3],
    gap: 4,
    zIndex: 50,
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  panelRow: {
    paddingVertical: 4,
  },
});
