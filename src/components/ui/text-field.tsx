import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { AppText } from './app-text';

export type TextFieldProps = TextInputProps & {
  label: string;
  error?: string;
};

export function TextField({ label, error, style, ...rest }: TextFieldProps) {
  const theme = useTheme();

  return (
    <View style={styles.field}>
      <AppText variant="label" color="textSecondary">
        {label}
      </AppText>
      <TextInput
        placeholderTextColor={theme.textFaint}
        style={[
          styles.input,
          {
            color: theme.text,
            backgroundColor: theme.surface,
            borderColor: error ? '#c0392b' : theme.divider,
          },
          style,
        ]}
        {...rest}
      />
      {error ? (
        <AppText variant="caption" color="inherit" style={styles.error}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: 5,
  },
  input: {
    minHeight: 46,
    paddingHorizontal: Spacing[3],
    paddingVertical: Spacing[2],
    fontSize: 15,
    borderWidth: 1.5,
    borderRadius: Radius.md,
  },
  error: {
    color: '#c0392b',
  },
});
