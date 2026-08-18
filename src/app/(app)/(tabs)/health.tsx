import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ScreenScaffold } from '@/components/app/screen-scaffold';
import { WeightChart } from '@/components/app/weight-chart';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { IconCircle } from '@/components/ui/icon-circle';
import { Tag } from '@/components/ui/tag';
import { Radius, Spacing } from '@/constants/theme';
import { usePetStore } from '@/context/pet-store-context';
import { useTheme } from '@/hooks/use-theme';
import {
  ageLabel,
  fmtVaccinationDate,
  fmtWeight,
  sortedVaccinations,
  vaccinationStatus,
  vaccinationStatusLabel,
  vaccinationStatusVariant,
} from '@/utils/pet-selectors';

export default function HealthScreen() {
  const theme = useTheme();
  const { activePet, appointments, cancelAppointment } = usePetStore();
  const petAppointments = appointments; // single shared list, shown for whichever pet booked it

  return (
    <ScreenScaffold title="Health" showPetSwitcher>
      <View style={styles.statGrid}>
        <StatTile label="Weight" value={fmtWeight(activePet.weightKg)} />
        <StatTile label="Age" value={ageLabel(activePet.birthday)} />
        <StatTile label="Sex" value={activePet.sex} />
      </View>

      <Card style={styles.chartCard}>
        <AppText variant="caption" style={{ color: theme.accentScale[700] }}>
          WEIGHT TREND
        </AppText>
        <AppText variant="cardTitle">Last 6 months</AppText>
        <View style={styles.chartWrap}>
          <WeightChart history={activePet.weightHistory} />
        </View>
      </Card>

      <SectionLabel>Vaccinations</SectionLabel>
      <View style={styles.table}>
        <View style={[styles.tableHeaderRow, { borderBottomColor: theme.divider }]}>
          <AppText variant="caption" color="textMuted" style={styles.colVaccine}>
            VACCINE
          </AppText>
          <AppText variant="caption" color="textMuted" style={styles.colDue}>
            NEXT DUE
          </AppText>
          <AppText variant="caption" color="textMuted" style={styles.colStatus}>
            STATUS
          </AppText>
        </View>
        {sortedVaccinations(activePet.vaccinations).map((v) => {
          const status = vaccinationStatus(v.nextDate);
          return (
            <View key={v.id} style={[styles.tableRow, { borderBottomColor: theme.divider }]}>
              <AppText variant="bodySmall" style={styles.colVaccine}>
                {v.name}
              </AppText>
              <AppText variant="bodySmall" style={styles.colDue}>
                {fmtVaccinationDate(v.nextDate)}
              </AppText>
              <View style={styles.colStatus}>
                <Tag label={vaccinationStatusLabel(status)} variant={vaccinationStatusVariant(status)} />
              </View>
            </View>
          );
        })}
      </View>

      <SectionLabel>Medicine reminders</SectionLabel>
      <View style={styles.list}>
        {activePet.medicines.length === 0 ? (
          <AppText variant="bodySmall" color="textMuted">
            No active medicines.
          </AppText>
        ) : (
          activePet.medicines.map((med) => (
            <View key={med.id} style={[styles.row, { borderBottomColor: theme.divider }]}>
              <IconCircle>
                <Ionicons name="medkit-outline" size={16} color={theme.accentScale[700]} />
              </IconCircle>
              <View style={styles.flex1}>
                <AppText variant="bodyStrong">{med.name}</AppText>
                <AppText variant="caption" color="textMuted">
                  {med.freq} · Next {med.next}
                </AppText>
              </View>
              <Tag label="Active" variant="neutral" />
            </View>
          ))
        )}
      </View>

      <SectionLabel>Vet &amp; grooming</SectionLabel>
      <View style={styles.hireRow}>
        <Button
          label="Book vet visit"
          variant="secondary"
          style={styles.flex1}
          onPress={() => router.push('/book-appointment?kind=vet')}
        />
        <Button
          label="Book grooming"
          variant="secondary"
          style={styles.flex1}
          onPress={() => router.push('/book-appointment?kind=grooming')}
        />
      </View>

      <View style={styles.list}>
        {petAppointments.length === 0 ? (
          <AppText variant="bodySmall" color="textMuted">
            No upcoming appointments.
          </AppText>
        ) : (
          petAppointments.map((ap) => (
            <View key={ap.id} style={[styles.row, { borderBottomColor: theme.divider }]}>
              <IconCircle tone="neutral">
                <Ionicons
                  name={ap.kind === 'Vet visit' ? 'medical-outline' : 'cut-outline'}
                  size={16}
                  color={theme.neutral[800]}
                />
              </IconCircle>
              <View style={styles.flex1}>
                <AppText variant="bodyStrong">
                  {ap.kind} · {ap.provider}
                </AppText>
                <AppText variant="caption" color="textMuted">
                  {ap.date} · {ap.time}
                </AppText>
              </View>
              <Pressable onPress={() => cancelAppointment(ap.id)} style={styles.cancelBtn}>
                <Ionicons name="close" size={13} color={theme.textMuted} />
              </Pressable>
            </View>
          ))
        )}
      </View>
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

function StatTile({ label, value }: { label: string; value: string }) {
  const theme = useTheme();
  return (
    <View style={[styles.statTile, { backgroundColor: theme.surface }]}>
      <AppText variant="statLabel">{label}</AppText>
      <AppText variant="statValue">{value}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  flex1: { flex: 1 },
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
  chartCard: { marginBottom: Spacing[6] - 2 },
  chartWrap: { marginTop: Spacing[2] },
  sectionLabel: { marginBottom: Spacing[2] + 2 },
  table: { marginBottom: Spacing[6] - 2 },
  tableHeaderRow: {
    flexDirection: 'row',
    paddingBottom: Spacing[2],
    borderBottomWidth: 2,
    marginBottom: 4,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing[2],
    borderBottomWidth: 1,
  },
  colVaccine: { flex: 1.4 },
  colDue: { flex: 1 },
  colStatus: { flex: 1 },
  list: { marginBottom: Spacing[6] - 2 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
    paddingVertical: 11,
    borderBottomWidth: 1,
  },
  hireRow: {
    flexDirection: 'row',
    gap: Spacing[2] + 2,
    marginBottom: Spacing[4],
  },
  cancelBtn: {
    padding: 4,
  },
});
