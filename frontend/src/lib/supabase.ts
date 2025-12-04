import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = (import.meta as any).env.VITE_SUPABASE_URL || '';
const SUPABASE_KEY = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || '';

// Check if we have valid Supabase credentials (not test placeholders)
const hasValidSupabaseCredentials = 
  SUPABASE_URL && 
  SUPABASE_KEY && 
  SUPABASE_URL.includes('supabase.co') && 
  !SUPABASE_URL.includes('test.supabase.co') &&
  SUPABASE_KEY !== 'test_key';

// Create a mock supabase client for development
const createMockClient = () => ({
  auth: {
    signUp: async (config: any) => ({
      data: {
        user: {
          id: 'mock-' + Math.random().toString(36).substr(2, 9),
          email: config.email,
          user_metadata: config.options?.data || {},
        },
      },
      error: null,
    }),
    signInWithPassword: async (config: any) => ({
      data: {
        session: {
          access_token: 'mock-token-' + Math.random().toString(36).substr(2, 9),
        },
        user: {
          id: 'mock-' + Math.random().toString(36).substr(2, 9),
          email: config.email,
          user_metadata: {},
        },
      },
      error: null,
    }),
    signOut: async () => ({ error: null }),
    getSession: async () => ({ data: { session: null }, error: null }),
    getUser: async () => ({ data: { user: null }, error: null }),
  },
});

export const supabase = hasValidSupabaseCredentials
  ? createClient(SUPABASE_URL, SUPABASE_KEY)
  : createMockClient() as any;

export interface AuthUser {
  id: string;
  email: string;
  user_metadata?: Record<string, any>;
}

export const authService = {
  async signUp(email: string, password: string, fullName: string) {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
        },
      });
      return { data, error };
    } catch (error) {
      console.warn('SignUp error:', error);
      return { data: null, error };
    }
  },

  async signIn(email: string, password: string) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      return { data, error };
    } catch (error) {
      console.warn('SignIn error:', error);
      return { data: null, error };
    }
  },

  async signOut() {
    try {
      const { error } = await supabase.auth.signOut();
      return { error };
    } catch (error) {
      console.warn('SignOut error:', error);
      return { error };
    }
  },

  async getSession() {
    try {
      const { data, error } = await supabase.auth.getSession();
      return { data, error };
    } catch (error) {
      console.warn('GetSession error:', error);
      return { data: null, error };
    }
  },

  async getUser() {
    try {
      const { data, error } = await supabase.auth.getUser();
      return { data, error };
    } catch (error) {
      console.warn('GetUser error:', error);
      return { data: { user: null }, error };
    }
  },
};
