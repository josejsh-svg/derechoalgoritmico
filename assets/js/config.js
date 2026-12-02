/* Configuración pública de Supabase.
   Pega aquí la URL y la clave "anon public" (Supabase > Project Settings > API).
   La clave anon es pública por diseño: la seguridad la dan las reglas RLS de
   supabase/schema.sql. NUNCA pegues aquí la clave "service_role". */
window.DA_CONFIG = {
  SUPABASE_URL: "",       // ej. https://xxxxxxxx.supabase.co
  SUPABASE_ANON_KEY: ""   // ej. eyJhbGciOi...
};
