import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

function looksLikeSupabaseAnonKey(value?: string) {
  return Boolean(value && (value.startsWith("eyJ") || value.startsWith("sb_publishable_")));
}

export const isSupabaseConfigured = Boolean(supabaseUrl) && looksLikeSupabaseAnonKey(supabaseAnonKey);

const memoryStorage = new Map<string, string>();

const safeStorage = {
  getItem: async (key: string) => {
    try {
      const value = await AsyncStorage.getItem(key);
      return value;
    } catch {
      return memoryStorage.get(key) ?? null;
    }
  },
  setItem: async (key: string, value: string) => {
    try {
      await AsyncStorage.setItem(key, value);
    } catch {
      memoryStorage.set(key, value);
    }
  },
  removeItem: async (key: string) => {
    try {
      await AsyncStorage.removeItem(key);
    } catch {
      memoryStorage.delete(key);
    }
  },
};

const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        storage: safeStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    })
  : null;

export function subscribeToAuth(callback) {
  if (!supabase) {
    callback(null);
    return () => {};
  }

  supabase.auth
    .getSession()
    .then(({ data }) => callback(data.session?.user || null))
    .catch(() => callback(null));

  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session?.user || null);
  });

  return () => data.subscription.unsubscribe();
}

export async function registerWithEmail(email, password) {
  if (!supabase) throw new Error("supabase-not-configured");
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
  });
  if (error) throw error;
  return data;
}

export async function loginWithEmail(email, password) {
  if (!supabase) throw new Error("supabase-not-configured");
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });
  if (error) throw error;
  return data;
}

export async function logoutCurrentUser() {
  if (!supabase) return;
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function sendPasswordResetEmail(email) {
  if (!supabase) throw new Error("supabase-not-configured");
  const { error } = await supabase.auth.resetPasswordForEmail(email.trim());
  if (error) throw error;
}

export async function updateCurrentUserPassword(password) {
  if (!supabase) throw new Error("supabase-not-configured");
  const { error } = await supabase.auth.updateUser({ password });
  if (error) throw error;
}

export async function loadUserProgress(userId) {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("user_progress")
    .select("cards, stats, language, theme, sprint_best")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return {
    cards: data.cards || null,
    stats: data.stats || null,
    language: data.language || null,
    theme: data.theme || null,
    sprintBest: typeof data.sprint_best === "number" ? data.sprint_best : null,
  };
}

export async function saveUserProgress(userId, payload) {
  if (!supabase) throw new Error("supabase-not-configured");

  const { error } = await supabase.from("user_progress").upsert(
    {
      user_id: userId,
      cards: payload.cards,
      stats: payload.stats,
      language: payload.language,
      theme: payload.theme,
      sprint_best: payload.sprintBest,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" },
  );

  if (error) throw error;
}
