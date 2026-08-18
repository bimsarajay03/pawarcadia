import { Link } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useSession } from '@/context/session-context';
import { useTheme } from '@/hooks/use-theme';

export default function LoginScreen() {
  const theme = useTheme();
  const { logIn, isSubmitting, error, clearError } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = () => {
    if (!email || !password) return;
    logIn({ email, password }).catch(() => {});
  };

  const fillDemo = () => {
    clearError();
    setEmail('alex@pawarcadia.app');
    setPassword('pawarcadia');
  };

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: theme.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <SafeAreaView style={styles.flex}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <AppText variant="h2" style={{ color: theme.accent }}>
              pawArcadia
            </AppText>
            <AppText variant="body" color="textSecondary" style={styles.tagline}>
              Every wag, purr, and moment — all in one place.
            </AppText>
          </View>

          <View style={styles.form}>
            <TextField
              label="Email"
              value={email}
              onChangeText={(v) => {
                clearError();
                setEmail(v);
              }}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              placeholder="you@example.com"
            />
            <TextField
              label="Password"
              value={password}
              onChangeText={(v) => {
                clearError();
                setPassword(v);
              }}
              secureTextEntry
              placeholder="••••••••"
            />

            {error ? (
              <AppText variant="bodySmall" style={styles.errorBanner}>
                {error}
              </AppText>
            ) : null}

            <Button label="Log in" onPress={submit} loading={isSubmitting} fullWidth />
            <Button label="Use demo account" variant="ghost" onPress={fillDemo} />
          </View>

          <View style={styles.footer}>
            <AppText variant="bodySmall" color="textSecondary">
              Don&apos;t have an account?
            </AppText>
            <Link href="/(auth)/signup" replace>
              <AppText variant="bodySmallStrong" style={{ color: theme.accent }}>
                Sign up
              </AppText>
            </Link>
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing[6],
  },
  header: {
    width: '100%',
    maxWidth: MaxContentWidth,
    marginBottom: Spacing[8],
  },
  tagline: {
    marginTop: Spacing[2],
  },
  form: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: Spacing[3],
  },
  errorBanner: {
    color: '#c0392b',
  },
  footer: {
    marginTop: Spacing[6],
    flexDirection: 'row',
    gap: 6,
  },
});
