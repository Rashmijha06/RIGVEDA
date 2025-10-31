// src/lib/supabaseClient.ts
// Simple Supabase client wrapper for the app.
// Uses Vite environment variables: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string || '';

if (!supabaseUrl || !supabaseAnonKey) {
  // In dev this is OK; in production ensure you set the VITE_ vars in your CI/CD or hosting.
  // We don't throw here to avoid breaking the app during local dev when variables are absent,
  // but you should set them to use Supabase features.
  // console.warn('Supabase environment variables are missing.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase;
