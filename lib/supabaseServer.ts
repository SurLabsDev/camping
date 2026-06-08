import { createClient } from "@supabase/supabase-js";

// Cliente para Server Components (solo lectura en el MVP, sin sesión de usuario).
// Se crea por request para no compartir estado entre usuarios.
export function getSupabaseServer() {
  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co";
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder-anon-key";

  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false },
  });
}
