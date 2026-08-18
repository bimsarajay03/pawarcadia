import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ModalScaffold } from '@/components/app/modal-scaffold';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Tag } from '@/components/ui/tag';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { EXTENSIONS } from '@/mocks/extensions';

export default function ExtensionDetailScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const ext = EXTENSIONS.find((e) => e.id === id) ?? EXTENSIONS[0];

  return (
    <ModalScaffold title={ext.title}>
      <View
        style={[
          styles.iconWrap,
          { backgroundColor: ext.tagVariant === 'pink' ? theme.pinkScale[100] : theme.accentScale[100] },
        ]}>
        <Ionicons
          name={ext.icon}
          size={32}
          color={ext.tagVariant === 'pink' ? theme.pinkScale[700] : theme.accentScale[700]}
        />
      </View>

      <Tag label="Coming soon" variant={ext.tagVariant} />
      <AppText variant="h3" style={styles.title}>
        {ext.title}
      </AppText>
      <AppText variant="body" color="textSecondary" style={styles.description}>
        {ext.description}
      </AppText>

      <Button label="Notify me when available" disabled fullWidth />
    </ModalScaffold>
  );
}

const styles = StyleSheet.create({
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: Radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing[4],
  },
  title: { marginTop: Spacing[3], marginBottom: Spacing[2] },
  description: { marginBottom: Spacing[6] },
});
