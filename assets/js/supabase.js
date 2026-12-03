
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

async function testSupabaseConnection() {
  const status = document.createElement("div");
  status.style.cssText = `
    position:fixed;
    bottom:10px;
    left:10px;
    right:10px;
    padding:12px;
    background:#fff;
    border:1px solid #ddd;
    border-radius:10px;
    z-index:99999;
    font-size:14px;
  `;
  status.textContent = "Memeriksa koneksi Supabase...";
  document.body.appendChild(status);

  try {
    const { data, error } = await window.ombSupabase
      .from("categories")
      .select("id")
      .limit(1);

    if (error) throw error;

    status.textContent = "Koneksi Supabase berhasil!";
    status.style.color = "green";
  } catch (error) {
    status.textContent = "Koneksi gagal: " + error.message;
    status.style.color = "red";
  }
}

if (window.ombSupabase) {
  window.addEventListener("load", testSupabaseConnection);
}
