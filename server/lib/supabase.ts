import { createClient } from '@supabase/supabase-js';
import { User } from '@shared/schema';

// This will be used when switching to Supabase
export const createSupabaseClient = () => {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase credentials');
  }

  return createClient(supabaseUrl, supabaseKey);
};

// Helper function to convert Supabase user to our User type
export const convertSupabaseUser = (supabaseUser: any): User => {
  return {
    id: supabaseUser.id,
    username: supabaseUser.username,
    password: supabaseUser.password,
  };
};

// Utility function to determine if we should use Supabase
export const shouldUseSupabase = () => {
  return process.env.USE_SUPABASE === 'true' && 
         process.env.SUPABASE_URL && 
         process.env.SUPABASE_ANON_KEY;
};

export const getSupabaseClient = () => {
  if (shouldUseSupabase()) {
    return createSupabaseClient();
  }
  // Return null to indicate we're using local storage
  return null;
};