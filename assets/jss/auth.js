// Placeholder autentikasi pengurus. Integrasi Supabase Auth menyusul setelah RLS diverifikasi.
const loginForm = document.getElementById('loginForm');
if (loginForm) loginForm.addEventListener('submit', e => {
  e.preventDefault();
  const msg = document.getElementById('loginMessage');
  if (msg) msg.textContent = 'Login belum diaktifkan. Backend Auth dan pemeriksaan role perlu diselesaikan dahulu.';
});
