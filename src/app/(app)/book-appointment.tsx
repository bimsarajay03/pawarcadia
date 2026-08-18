import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ModalScaffold } from '@/components/app/modal-scaffold';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { Radius, Spacing } from '@/constants/theme';
import { usePetStore } from '@/context/pet-store-context';
import { useTheme } from '@/hooks/use-theme';
import { GROOM_PROVIDERS, VET_PROVIDERS } from '@/mocks/providers';

export default function BookAppointmentScreen() {
  const theme = useTheme();
  const { kind: kindParam } = useLocalSearchParams<{ kind: string }>();
  const kind = kindParam === 'grooming' ? 'Grooming' : 'Vet visit';
  const providers = kind === 'Grooming' ? GROOM_PROVIDERS : VET_PROVIDERS;
  const { activePet, confirmAppointment } = usePetStore();

  const [provider, setProvider] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const canSubmit = provider.length > 0 && date.trim().length > 0;

  const submit = () => {
    if (!canSubmit) return;
    confirmAppointment({ kind, provider, date: date.trim(), time: time.trim() || 'TBD' });
    router.replace('/health');
  };

  return (
    <ModalScaffold title={kind === 'Grooming' ? 'Book grooming' : 'Book a vet visit'}>
      <AppText variant="sectionLabel" style={styles.sectionLabel}>
        Provider
      </AppText>
      <View style={styles.providerList}>
        {providers.map((name) => {
          const selected = provider === name;
          return (
            <Pressable
              key={name}
              onPress={() => setProvider(name)}
              style={[
                styles.providerRow,
                { borderColor: selected ? theme.accent : theme.divider, backgroundColor: theme.surface },
              ]}>
              <View
                style={[
                  styles.radioDot,
                  { borderColor: selected ? theme.accent : theme.divider },
                  selected && { backgroundColor: theme.accent },
                ]}
              />
              <AppText variant="bodyStrong">{name}</AppText>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.fields}>
        <TextField label="Date" value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" />
        <TextField label="Time" value={time} onChangeText={setTime} placeholder="e.g. 2:30 PM" />
      </View>

      <Button
        label={`Confirm booking for ${activePet.name}`}
        onPress={submit}
        disabled={!canSubmit}
        fullWidth
      />
    </ModalScaffold>
  );
}

const styles = StyleSheet.create({
  sectionLabel: { marginBottom: Spacing[2] },
  providerList: { gap: Spacing[2] + 2, marginBottom: Spacing[4] },
  providerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
    padding: Spacing[3],
    borderRadius: Radius.md,
    borderWidth: 1.5,
  },
  radioDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
  },
  fields: { gap: Spacing[3], marginBottom: Spacing[4] },
});
