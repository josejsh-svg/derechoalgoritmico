/* Configuración pública de Supabase.
   Pega aquí la URL y la clave "anon public" (Supabase > Project Settings > API).
   La clave anon es pública por diseño: la seguridad la dan las reglas RLS de
   supabase/schema.sql (en el repositorio privado). NUNCA pegues aquí la clave "service_role". */
window.DA_CONFIG = {
  SUPABASE_URL: "https://xbaoyjyfweglibpkhslu.supabase.co",       // ej. https://xxxxxxxx.supabase.co
  SUPABASE_ANON_KEY: "sb_publishable_JhBDfEnI3ehXe0MNUaN0Dg_nTWLHgxx"   // ej. eyJhbGciOi...
};
