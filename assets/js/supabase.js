
// OMB FINANCE - SUPABASE CONNECTION

const SUPABASE_URL =
  "https://vkuhlncntybxenqcjgtb.supabase.co";

const SUPABASE_ANON_KEY =
  "sb_publishable_S0okegjDg1ZbnATI2P-wqQ_NcuQK3Ck";

// Pastikan library Supabase sudah dimuat
if (!window.supabase?.createClient) {
  console.error("Supabase JS library belum dimuat.");
} else {
  window.ombSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY,
    {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    }
  );

  console.log("OMB Finance: Supabase berhasil diinisialisasi.");
}
