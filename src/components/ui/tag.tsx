import { StyleSheet, View } from 'react-native';

import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { AppText } from './app-text';

export type TagVariant = 'accent' | 'accent2' | 'neutral' | 'outline' | 'pink';

export function Tag({ label, variant = 'neutral' }: { label: string; variant?: TagVariant }) {
  const theme = useTheme();

  const bg =
    variant === 'accent'
      ? theme.accentScale[100]
      : variant === 'accent2'
        ? theme.accent2Scale[100]
        : variant === 'pink'
          ? theme.pinkScale[100]
          : variant === 'neutral'
            ? theme.neutral[200]
            : 'transparent';

  const fg =
    variant === 'accent'
      ? theme.accentScale[800]
      : variant === 'accent2'
        ? theme.accent2Scale[800]
        : variant === 'pink'
          ? theme.pinkScale[800]
          : variant === 'neutral'
            ? theme.neutral[800]
            : theme.accent;

  return (
    <View
      style={[
        styles.tag,
        { backgroundColor: bg },
        variant === 'outline' && { borderWidth: 1.5, borderColor: theme.accent },
      ]}>
      <AppText variant="caption" color="inherit" style={[styles.text, { color: fg }]}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 11,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
  },
});
