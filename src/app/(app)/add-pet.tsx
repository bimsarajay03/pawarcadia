import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ModalScaffold } from '@/components/app/modal-scaffold';
import { Button } from '@/components/ui/button';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { TextField } from '@/components/ui/text-field';
import { Radius, Spacing } from '@/constants/theme';
import { usePetStore } from '@/context/pet-store-context';
import { useTheme } from '@/hooks/use-theme';

export default function AddPetScreen() {
  const theme = useTheme();
  const { addPet } = usePetStore();
  const [name, setName] = useState('');
  const [species, setSpecies] = useState<'Dog' | 'Cat'>('Dog');
  const [breed, setBreed] = useState('');
  const [birthday, setBirthday] = useState('');

  const submit = () => {
    if (!name.trim()) return;
    addPet({ name: name.trim(), species, breed: breed.trim(), birthday: birthday.trim() || new Date().toISOString() });
    router.back();
  };

  return (
    <ModalScaffold title="Add a pet">
      <View style={[styles.photoSlot, { backgroundColor: theme.surface, borderColor: theme.divider }]}>
        <Ionicons name="camera-outline" size={22} color={theme.textMuted} />
      </View>

      <View style={styles.form}>
        <TextField label="Name" value={name} onChangeText={setName} placeholder="Pet's name" />
        <View style={styles.field}>
          <SegmentedControl
            value={species}
            onChange={(v) => setSpecies(v as 'Dog' | 'Cat')}
            options={[
              { value: 'Dog', label: 'Dog' },
              { value: 'Cat', label: 'Cat' },
            ]}
          />
        </View>
        <TextField label="Breed" value={breed} onChangeText={setBreed} placeholder="e.g. Golden Retriever" />
        <TextField
          label="Birthday"
          value={birthday}
          onChangeText={setBirthday}
          placeholder="YYYY-MM-DD"
        />
        <Button label="Add pet" onPress={submit} fullWidth />
      </View>
    </ModalScaffold>
  );
}

const styles = StyleSheet.create({
  photoSlot: {
    height: 140,
    borderRadius: Radius.md,
    borderWidth: 2,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing[4],
  },
  form: { gap: Spacing[3] },
  field: { gap: 5 },
});
