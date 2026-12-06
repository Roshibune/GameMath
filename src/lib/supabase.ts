import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const usarMock =
  import.meta.env.DEV && import.meta.env.PUBLIC_USE_MOCK === "true";

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabasePublishableKey =
  import.meta.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!usarMock && (!supabaseUrl || !supabasePublishableKey)) {
  throw new Error("Faltam as configurações públicas do Supabase no .env.local.");
}

export const supabase: SupabaseClient = usarMock
  ? ((await import("./supabase.mock")).supabase as SupabaseClient)
  : createClient(supabaseUrl, supabasePublishableKey);

export async function makeStudentEmail(nickname: string): Promise<string> {
  const normalized = nickname.trim().normalize("NFKC").toLowerCase();
  const bytes = new TextEncoder().encode(normalized);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  const hashHex = Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

  return `student-${hashHex.slice(0, 32)}@students.gamemath.invalid`;
}
