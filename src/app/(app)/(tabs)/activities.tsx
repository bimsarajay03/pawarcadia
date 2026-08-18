import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ScreenScaffold } from '@/components/app/screen-scaffold';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { IconCircle } from '@/components/ui/icon-circle';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Tag } from '@/components/ui/tag';
import { TextField } from '@/components/ui/text-field';
import { Radius, Spacing } from '@/constants/theme';
import { usePetStore, SITTER_STAGE_LABELS, WALKER_STAGE_LABELS } from '@/context/pet-store-context';
import { useTheme } from '@/hooks/use-theme';
import type { ActivityType } from '@/mocks/pets';
import { activityIconName } from '@/utils/activity-icon';
import { activityTypeLabel, weekBars, weekTotal } from '@/utils/pet-selectors';

type Filter = 'all' | ActivityType;

export default function ActivitiesScreen() {
  const theme = useTheme();
  const { activePet, addActivity, walkerBooking, sitterBooking } = usePetStore();
  const [filter, setFilter] = useState<Filter>('all');
  const [showForm, setShowForm] = useState(false);
  const [type, setType] = useState<ActivityType>('walk');
  const [label, setLabel] = useState('');
  const [time, setTime] = useState('');

  const walkWord = activePet.species === 'Cat' ? 'Play' : 'Walk';
  const bars = weekBars(activePet.activities);
  const filtered = activePet.activities.filter((a) => filter === 'all' || a.type === filter);

  const submit = () => {
    if (!label.trim()) return;
    addActivity(activePet.id, { type, label: label.trim(), time: time.trim() || 'Just now' });
    setLabel('');
    setTime('');
    setShowForm(false);
  };

  return (
    <ScreenScaffold title="Activities" showPetSwitcher>
      <View style={styles.segmentWrap}>
        <SegmentedControl
          value={filter}
          onChange={(v) => setFilter(v as Filter)}
          options={[
            { value: 'all', label: 'All' },
            { value: 'walk', label: walkWord },
            { value: 'feed', label: 'Feed' },
            { value: 'med', label: 'Meds' },
          ]}
        />
      </View>

      <Card style={styles.weekCard}>
        <AppText variant="caption" style={{ color: theme.accentScale[700] }}>
          THIS WEEK
        </AppText>
        <AppText variant="cardTitle">
          {weekTotal(activePet.activities)} {walkWord.toLowerCase()}s &amp; more logged
        </AppText>
        <View style={styles.barsRow}>
          {bars.map((b, i) => (
            <View key={i} style={styles.barCol}>
              <View
                style={[styles.bar, { height: b.heightPx, backgroundColor: theme.accentScale[300] }]}
              />
              <AppText variant="caption" color="textFaint">
                {b.day}
              </AppText>
            </View>
          ))}
        </View>
      </Card>

      {walkerBooking ? (
        <Pressable
          onPress={() => router.push('/track-walker')}
          style={[styles.liveCard, { backgroundColor: theme.surface }]}>
          <IconCircle>
            <Ionicons name="paw-outline" size={18} color={theme.accentScale[700]} />
          </IconCircle>
          <View style={styles.flex1}>
            <AppText variant="bodySmallStrong">Walk with {walkerBooking.walkerName}</AppText>
            <AppText variant="caption" color="textMuted">
              {WALKER_STAGE_LABELS[walkerBooking.stage]} · tap to track
            </AppText>
          </View>
          <Tag label="Live" variant="accent" />
        </Pressable>
      ) : null}

      {sitterBooking ? (
        <Pressable
          onPress={() => router.push('/track-session')}
          style={[styles.liveCard, { backgroundColor: theme.surface }]}>
          <IconCircle>
            <Ionicons name="people-outline" size={18} color={theme.accentScale[700]} />
          </IconCircle>
          <View style={styles.flex1}>
            <AppText variant="bodySmallStrong">Session with {sitterBooking.sitterName}</AppText>
            <AppText variant="caption" color="textMuted">
              {SITTER_STAGE_LABELS[sitterBooking.stage]} · tap to track
            </AppText>
          </View>
          <Tag label="Live" variant="accent" />
        </Pressable>
      ) : null}

      <View style={styles.hireRow}>
        <Button label="Hire a walker" variant="secondary" style={styles.flex1} onPress={() => router.push('/hire-walker')} />
        <Button label="Hire a sitter" variant="secondary" style={styles.flex1} onPress={() => router.push('/hire-sitter')} />
      </View>

      <Button
        label="Log activity"
        icon={<Ionicons name="add" size={14} color={theme.accentOn} />}
        onPress={() => setShowForm((s) => !s)}
        fullWidth
        style={styles.logButton}
      />

      {showForm ? (
        <Card style={styles.formCard}>
          <SegmentedControl
            value={type}
            onChange={(v) => setType(v as ActivityType)}
            options={[
              { value: 'walk', label: walkWord },
              { value: 'feed', label: 'Feed' },
              { value: 'med', label: 'Medicine' },
            ]}
          />
          <TextField
            label="What happened"
            value={label}
            onChangeText={setLabel}
            placeholder="e.g. Evening walk — 1.5 mi"
          />
          <TextField label="Time" value={time} onChangeText={setTime} placeholder="e.g. 6:30 PM" />
          <Button label="Save entry" onPress={submit} fullWidth />
        </Card>
      ) : null}

      <View>
        {filtered.length === 0 ? (
          <AppText variant="bodySmall" color="textMuted">
            No activity logged yet.
          </AppText>
        ) : (
          filtered.map((act) => (
            <View key={act.id} style={[styles.activityRow, { borderBottomColor: theme.divider }]}>
              <IconCircle tone="neutral">
                <Ionicons name={activityIconName(act.type)} size={16} color={theme.neutral[800]} />
              </IconCircle>
              <View style={styles.flex1}>
                <AppText variant="bodyStrong">{act.label}</AppText>
                <AppText variant="caption" color="textMuted">
                  {activityTypeLabel(act.type, activePet.species)} · {act.date} · {act.time}
                </AppText>
              </View>
            </View>
          ))
        )}
      </View>
    </ScreenScaffold>
  );
}

const styles = StyleSheet.create({
  flex1: { flex: 1 },
  segmentWrap: { marginBottom: Spacing[4] },
  weekCard: { marginBottom: Spacing[4] + 2 },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
    height: 44,
    marginTop: Spacing[2],
  },
  barCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 4,
    height: '100%',
  },
  bar: {
    width: '100%',
    borderRadius: 3,
  },
  liveCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
    padding: Spacing[3] + 2,
    borderRadius: Radius.md,
    marginBottom: Spacing[3] + 2,
  },
  hireRow: {
    flexDirection: 'row',
    gap: Spacing[2] + 2,
    marginBottom: Spacing[4] + 2,
  },
  logButton: {
    marginBottom: Spacing[3] + 2,
  },
  formCard: {
    marginBottom: Spacing[4] + 2,
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
    paddingVertical: 11,
    borderBottomWidth: 1,
  },
});
