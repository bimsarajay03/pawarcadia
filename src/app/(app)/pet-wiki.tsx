import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { ModalScaffold } from '@/components/app/modal-scaffold';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tag } from '@/components/ui/tag';
import { Radius, Spacing } from '@/constants/theme';
import { usePetStore } from '@/context/pet-store-context';
import { useTheme } from '@/hooks/use-theme';

type WikiStatus = 'idle' | 'scanning' | 'result';

export default function PetWikiScreen() {
  const theme = useTheme();
  const { activePet } = usePetStore();
  const [status, setStatus] = useState<WikiStatus>('idle');

  useEffect(() => {
    if (status !== 'scanning') return;
    const t = setTimeout(() => setStatus('result'), 1400);
    return () => clearTimeout(t);
  }, [status]);

  return (
    <ModalScaffold title="Pet Wiki · Lens scan">
      {status === 'idle' ? (
        <Pressable
          onPress={() => setStatus('scanning')}
          style={[styles.scanBox, { borderColor: theme.divider }]}>
          <Ionicons name="camera-outline" size={28} color={theme.textMuted} />
          <Button label="Scan with Lens" onPress={() => setStatus('scanning')} style={styles.scanButton} />
        </Pressable>
      ) : null}

      {status === 'scanning' ? (
        <View style={[styles.scanBox, { borderColor: theme.divider }]}>
          <ActivityIndicator color={theme.accent} size="large" />
          <AppText variant="bodySmall" color="textMuted" style={styles.scanningText}>
            Identifying breed…
          </AppText>
        </View>
      ) : null}

      {status === 'result' ? (
        <View>
          <View style={[styles.photoPlaceholder, { backgroundColor: theme.neutral[300] }]}>
            <Ionicons name="paw" size={32} color={theme.neutral[600]} />
            <View style={styles.matchTag}>
              <Tag label="94% match" variant="accent" />
            </View>
          </View>

          <AppText variant="h3" style={styles.breedTitle}>
            {activePet.breed}
          </AppText>

          <View style={styles.grid}>
            <Card style={styles.card}>
              <AppText variant="bodySmallStrong">Feeding</AppText>
              <AppText variant="caption" color="textMuted">
                {activePet.care.feeding}
              </AppText>
            </Card>
            <Card style={styles.card}>
              <AppText variant="bodySmallStrong">Grooming</AppText>
              <AppText variant="caption" color="textMuted">
                {activePet.care.grooming}
              </AppText>
            </Card>
            <Card style={styles.card}>
              <AppText variant="bodySmallStrong">Exercise</AppText>
              <AppText variant="caption" color="textMuted">
                {activePet.care.exercise}
              </AppText>
            </Card>
            <Card style={styles.card}>
              <AppText variant="bodySmallStrong">Temperament</AppText>
              <AppText variant="caption" color="textMuted">
                {activePet.care.temperament}
              </AppText>
            </Card>
          </View>

          <Button
            label={`Save to ${activePet.name}'s care guide`}
            fullWidth
            style={styles.saveButton}
            onPress={() => setStatus('idle')}
          />
          <Button label="Scan again" variant="ghost" onPress={() => setStatus('idle')} />
        </View>
      ) : null}
    </ModalScaffold>
  );
}

const styles = StyleSheet.create({
  scanBox: {
    minHeight: 220,
    borderRadius: Radius.md,
    borderWidth: 2,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing[3],
  },
  scanButton: { marginTop: 0 },
  scanningText: {},
  photoPlaceholder: {
    height: 180,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing[3],
    position: 'relative',
  },
  matchTag: {
    position: 'absolute',
    top: Spacing[2],
    right: Spacing[2],
  },
  breedTitle: { marginBottom: Spacing[3] },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing[2] + 2,
    marginBottom: Spacing[4],
  },
  card: { width: '47%' },
  saveButton: { marginBottom: Spacing[2] },
});
