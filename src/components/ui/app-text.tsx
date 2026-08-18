import { StyleSheet, Text, type TextProps } from 'react-native';

import { Fonts, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type AppTextVariant =
  | 'h2'
  | 'h3'
  | 'cardTitle'
  | 'sectionLabel'
  | 'statValue'
  | 'statLabel'
  | 'body'
  | 'bodyStrong'
  | 'bodySmall'
  | 'bodySmallStrong'
  | 'caption'
  | 'label'
  | 'button';

export type AppTextProps = TextProps & {
  variant?: AppTextVariant;
  color?: ThemeColor | 'inherit';
};

export function AppText({ style, variant = 'body', color, ...rest }: AppTextProps) {
  const theme = useTheme();
  const resolvedColor = color === 'inherit' ? undefined : theme[color ?? 'text'];
  return (
    <Text
      style={[styles[variant], resolvedColor ? { color: resolvedColor } : undefined, style]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  h2: {
    fontFamily: Fonts.headingBold,
    fontSize: 26,
    lineHeight: 30,
  },
  h3: {
    fontFamily: Fonts.headingBold,
    fontSize: 20,
    lineHeight: 24,
  },
  cardTitle: {
    fontFamily: Fonts.headingBold,
    fontSize: 17,
    lineHeight: 21,
  },
  sectionLabel: {
    fontFamily: Fonts.headingExtraBold,
    fontSize: 11,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    opacity: 0.55,
  },
  statValue: {
    fontFamily: Fonts.headingExtraBold,
    fontSize: 16,
    lineHeight: 19,
  },
  statLabel: {
    fontFamily: Fonts.bodySemiBold,
    fontSize: 10,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    opacity: 0.6,
  },
  body: {
    fontFamily: Fonts.body,
    fontSize: 15,
    lineHeight: 21,
  },
  bodyStrong: {
    fontFamily: Fonts.bodyBold,
    fontSize: 14,
    lineHeight: 20,
  },
  bodySmall: {
    fontFamily: Fonts.body,
    fontSize: 13,
    lineHeight: 18,
  },
  bodySmallStrong: {
    fontFamily: Fonts.bodyBold,
    fontSize: 13,
    lineHeight: 18,
  },
  caption: {
    fontFamily: Fonts.bodyMedium,
    fontSize: 11,
    lineHeight: 15,
  },
  label: {
    fontFamily: Fonts.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
  },
  button: {
    fontFamily: Fonts.headingBold,
    fontSize: 14,
    lineHeight: 17,
  },
});
