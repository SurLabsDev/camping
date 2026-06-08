import { createClient } from "@supabase/supabase-js";

// Cliente para el navegador (componentes client). Usa la anon key.
// La seguridad real vive en las políticas RLS de Supabase, no en este cliente.
// Placeholders para que el build no falle si falta el .env.local; si las
// variables reales no están, las queries fallan y la UI muestra un aviso.
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co";
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder-anon-key";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false,
  },
});
