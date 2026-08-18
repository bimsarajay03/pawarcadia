import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Mock Auth service. Shaped like the real thing (async, throws on failure, returns
 * {token, user}) so swapping this module for a fetch() call to the real NestJS Auth
 * service later doesn't require touching any screen code.
 */

export type AuthUser = {
  id: string;
  name: string;
  email: string;
};

export type AuthSession = {
  token: string;
  user: AuthUser;
};

type StoredUser = AuthUser & { password: string };

const USERS_KEY = 'pawarcadia.mockUsersDb';

const SEED_USERS: StoredUser[] = [
  {
    id: 'user-alex',
    name: 'Alex Rivera',
    email: 'alex@pawarcadia.app',
    password: 'pawarcadia',
  },
];

export class AuthError extends Error {}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function makeToken(userId: string) {
  return `mock.${userId}.${Date.now()}`;
}

async function readUsers(): Promise<StoredUser[]> {
  const raw = await AsyncStorage.getItem(USERS_KEY);
  if (!raw) {
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(SEED_USERS));
    return SEED_USERS;
  }
  return JSON.parse(raw) as StoredUser[];
}

async function writeUsers(users: StoredUser[]) {
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function toPublicUser(user: StoredUser): AuthUser {
  return { id: user.id, name: user.name, email: user.email };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const authClient = {
  async logIn({ email, password }: { email: string; password: string }): Promise<AuthSession> {
    await delay(600);
    const users = await readUsers();
    const match = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!match || match.password !== password) {
      throw new AuthError('That email and password combination doesn’t match our records.');
    }
    return { token: makeToken(match.id), user: toPublicUser(match) };
  },

  async signUp({
    name,
    email,
    password,
  }: {
    name: string;
    email: string;
    password: string;
  }): Promise<AuthSession> {
    await delay(700);
    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (trimmedName.length < 2) {
      throw new AuthError('Enter your name.');
    }
    if (!EMAIL_RE.test(normalizedEmail)) {
      throw new AuthError('Enter a valid email address.');
    }
    if (password.length < 6) {
      throw new AuthError('Password must be at least 6 characters.');
    }

    const users = await readUsers();
    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      throw new AuthError('An account with that email already exists.');
    }

    const newUser: StoredUser = {
      id: `user-${Date.now()}`,
      name: trimmedName,
      email: normalizedEmail,
      password,
    };
    await writeUsers([...users, newUser]);
    return { token: makeToken(newUser.id), user: toPublicUser(newUser) };
  },
};
