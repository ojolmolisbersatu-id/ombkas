
document.addEventListener("DOMContentLoaded", async () => {
  const totalEl = document.getElementById("totalMembers");
  const activeEl = document.getElementById("activeMembers");
  const inactiveEl = document.getElementById("inactiveMembers");

  if (!window.ombSupabase) {
    console.error("Supabase belum tersedia");
    return;
  }

  try {
    const { data, error } = await window.ombSupabase
      .rpc("omb_public_member_stats");

    if (error) throw error;

    const stats = data?.[0];

    if (!stats) throw new Error("Data statistik kosong");

    if (totalEl) totalEl.textContent =
      Number(stats.total_anggota).toLocaleString("id-ID");

    if (activeEl) activeEl.textContent =
      Number(stats.anggota_aktif).toLocaleString("id-ID");

    if (inactiveEl) inactiveEl.textContent =
      Number(stats.anggota_nonaktif).toLocaleString("id-ID");

  } catch (error) {
    console.error("Gagal mengambil statistik:", error.message);

    [totalEl, activeEl, inactiveEl].forEach(el => {
      if (el) el.textContent = "Gagal";
    });
  }
});
