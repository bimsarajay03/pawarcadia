import { StyleSheet, View } from 'react-native';

import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function IconCircle({
  children,
  tone = 'accent',
  size = 34,
}: {
  children: React.ReactNode;
  tone?: 'accent' | 'neutral';
  size?: number;
}) {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.circle,
        {
          width: size,
          height: size,
          backgroundColor: tone === 'accent' ? theme.accentScale[100] : theme.neutral[200],
        },
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
