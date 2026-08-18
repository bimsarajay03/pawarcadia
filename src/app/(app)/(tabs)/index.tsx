import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ScreenScaffold } from '@/components/app/screen-scaffold';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { IconCircle } from '@/components/ui/icon-circle';
import { Tag } from '@/components/ui/tag';
import { Radius, Spacing } from '@/constants/theme';
import { usePetStore } from '@/context/pet-store-context';
import { useTheme } from '@/hooks/use-theme';
import { EXTENSIONS } from '@/mocks/extensions';
import { activityIconName } from '@/utils/activity-icon';
import { activityTypeLabel, ageLabel, fmtWeight } from '@/utils/pet-selectors';

export default function HomeScreen() {
  const theme = useTheme();
  const { activePet, toggleReminder } = usePetStore();

  return (
    <ScreenScaffold title="pawArcadia" showPetSwitcher>
      <AppText variant="bodySmall" color="textSecondary">
        Good to see you
      </AppText>
      <AppText variant="h2" style={styles.heading}>
        {activePet.name}&apos;s day
      </AppText>

      <View style={styles.statGrid}>
        <StatTile label="Weight" value={fmtWeight(activePet.weightKg)} />
        <StatTile label="Age" value={ageLabel(activePet.birthday)} />
        <StatTile label="Breed" value={activePet.breed} small />
      </View>

      <SectionLabel>Today&apos;s schedule</SectionLabel>
      <View style={styles.scheduleList}>
        {activePet.reminders.length === 0 ? (
          <AppText variant="bodySmall" color="textMuted">
            No reminders yet for {activePet.name}.
          </AppText>
        ) : (
          activePet.reminders.map((rem) => (
            <View key={rem.id} style={[styles.reminderRow, { borderBottomColor: theme.divider, opacity: rem.done ? 0.55 : 1 }]}>
              <IconCircle>
                <Ionicons name={activityIconName(rem.type)} size={16} color={theme.accentScale[700]} />
              </IconCircle>
              <View style={styles.flex1}>
                <AppText variant="bodyStrong">{rem.label}</AppText>
                <AppText variant="caption" color="textMuted">
                  {activityTypeLabel(rem.type, activePet.species)} · {rem.time}
                </AppText>
              </View>
              <Pressable
                onPress={() => toggleReminder(activePet.id, rem.id)}
                style={[
                  styles.checkbox,
                  {
                    borderColor: rem.done ? theme.accent : theme.divider,
                    backgroundColor: rem.done ? theme.accent : 'transparent',
                  },
                ]}>
                {rem.done ? <Ionicons name="checkmark" size={14} color={theme.accentOn} /> : null}
              </Pressable>
            </View>
          ))
        )}
      </View>

      <SectionLabel>Quick actions</SectionLabel>
      <View style={styles.quickGrid}>
        <QuickAction
          icon="camera-outline"
          title="Pet Wiki scan"
          subtitle="Identify breed & care tips"
          onPress={() => router.push('/pet-wiki')}
        />
        <QuickAction
          icon="book-outline"
          title="Care guide"
          subtitle="Feeding, grooming & more"
          onPress={() => router.push('/care-instructions')}
        />
        <QuickAction
          icon="add-outline"
          title="Log activity"
          subtitle="Track a walk, feed or dose"
          onPress={() => router.push('/activities')}
        />
        <QuickAction
          icon="people-outline"
          title="Invite a friend"
          subtitle={`Grow ${activePet.name}'s circle`}
          onPress={() => router.push('/social')}
        />
      </View>

      <Button
        label="Book a walker, sitter, vet or groomer"
        variant="secondary"
        fullWidth
        icon={<Ionicons name="calendar-outline" size={14} color={theme.text} />}
        onPress={() => router.push('/services')}
        style={styles.servicesButton}
      />

      <SectionLabel>Coming to pawArcadia</SectionLabel>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.extensionsRow}>
        {EXTENSIONS.map((ext) => (
          <Pressable
            key={ext.id}
            onPress={() => router.push(`/extension/${ext.id}`)}
            style={[styles.extensionCard, { backgroundColor: theme.surface }]}>
            <Ionicons
              name={ext.icon}
              size={18}
              color={ext.tagVariant === 'pink' ? theme.pinkScale[700] : theme.accentScale[700]}
            />
            <AppText variant="bodySmallStrong">{ext.title}</AppText>
            <Tag label="Soon" variant={ext.tagVariant} />
          </Pressable>
        ))}
      </ScrollView>
    </ScreenScaffold>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <AppText variant="sectionLabel" style={styles.sectionLabel}>
      {children}
    </AppText>
  );
}

function StatTile({ label, value, small }: { label: string; value: string; small?: boolean }) {
  const theme = useTheme();
  return (
    <View style={[styles.statTile, { backgroundColor: theme.surface }]}>
      <AppText variant="statLabel">{label}</AppText>
      <AppText variant="statValue" style={small && styles.statValueSmall} numberOfLines={2}>
        {value}
      </AppText>
    </View>
  );
}

function QuickAction({
  icon,
  title,
  subtitle,
  onPress,
}: {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  title: string;
  subtitle: string;
  onPress: () => void;
}) {
  const theme = useTheme();
  return (
    <Pressable onPress={onPress} style={[styles.quickCard, { backgroundColor: theme.surface }]}>
      <Ionicons name={icon} size={20} color={theme.accentScale[700]} />
      <AppText variant="bodySmallStrong">{title}</AppText>
      <AppText variant="caption" color="textMuted">
        {subtitle}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex1: { flex: 1 },
  heading: { marginBottom: Spacing[4] },
  statGrid: {
    flexDirection: 'row',
    gap: Spacing[2],
    marginBottom: Spacing[6] - 2,
  },
  statTile: {
    flex: 1,
    padding: Spacing[2] + 2,
    borderRadius: Radius.sm,
    gap: 4,
  },
  statValueSmall: {
    fontSize: 12.5,
    lineHeight: 15,
  },
  sectionLabel: {
    marginBottom: Spacing[2] + 2,
  },
  scheduleList: {
    marginBottom: Spacing[6] - 2,
  },
  reminderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
    paddingVertical: 11,
    borderBottomWidth: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: Radius.sm,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing[2] + 2,
    marginBottom: Spacing[6],
  },
  quickCard: {
    width: '47%',
    padding: Spacing[3] + 2,
    borderRadius: Radius.md,
    gap: Spacing[2],
  },
  servicesButton: {
    marginBottom: Spacing[6],
  },
  extensionsRow: {
    gap: Spacing[2] + 2,
    paddingBottom: Spacing[6] + 2,
  },
  extensionCard: {
    width: 108,
    padding: Spacing[3],
    borderRadius: Radius.md,
    gap: Spacing[2],
  },
});
