// Filter kategori + modal detail proyek
const tombol = document.querySelectorAll('[data-filter]');
const kartu = document.querySelectorAll('.kv-item');
tombol.forEach(b => b.addEventListener('click', () => {
  tombol.forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  kartu.forEach(k => k.classList.toggle('d-none', b.dataset.filter !== 'semua' && k.dataset.kat !== b.dataset.filter));
}));
const modal = new bootstrap.Modal('#modalProyek');
kartu.forEach(k => k.querySelector('button').addEventListener('click', e => {
  document.getElementById('mJudul').textContent = e.target.dataset.judul;
  document.getElementById('mKat').textContent = k.dataset.kat;
  document.getElementById('mDesk').textContent = e.target.dataset.desk;
  modal.show();
}));
