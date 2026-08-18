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

export default function SignupScreen() {
  const theme = useTheme();
  const { signUp, isSubmitting, error, clearError } = useSession();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = () => {
    if (!name || !email || !password) return;
    signUp({ name, email, password }).catch(() => {});
  };

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: theme.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <SafeAreaView style={styles.flex}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <AppText variant="h2" style={{ color: theme.accent }}>
              Create your account
            </AppText>
            <AppText variant="body" color="textSecondary" style={styles.tagline}>
              Set up a home for your pet&apos;s care, activity, and friends.
            </AppText>
          </View>

          <View style={styles.form}>
            <TextField
              label="Your name"
              value={name}
              onChangeText={(v) => {
                clearError();
                setName(v);
              }}
              autoComplete="name"
              placeholder="Alex Rivera"
            />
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
              placeholder="At least 6 characters"
            />

            {error ? (
              <AppText variant="bodySmall" style={styles.errorBanner}>
                {error}
              </AppText>
            ) : null}

            <Button label="Create account" onPress={submit} loading={isSubmitting} fullWidth />
          </View>

          <View style={styles.footer}>
            <AppText variant="bodySmall" color="textSecondary">
              Already have an account?
            </AppText>
            <Link href="/(auth)/login" replace>
              <AppText variant="bodySmallStrong" style={{ color: theme.accent }}>
                Log in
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
