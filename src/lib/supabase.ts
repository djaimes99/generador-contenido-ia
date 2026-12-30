// src/lib/supabase.ts
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY en el .env",
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Coincide con la tabla `generations` de api/index.ts
export type GenerationRow = {
  id: string;
  user_id: string;
  prompt: string;
  type: string;
  tone: string;
  content: string;
  created_at: string;
};
