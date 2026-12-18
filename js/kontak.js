const form = document.getElementById('formBrief');
const desk = document.getElementById('deskripsi');
const NO_WA = '6285295457573', EMAIL = 'Kreasivaedit@gmail.com';

// Isi otomatis dari halaman Estimasi (jika ada)
const est = localStorage.getItem('kreasiva_estimasi');
if (est) desk.value = 'Estimasi yang saya pilih: ' + est + '. ';
const hitungKar = () => document.getElementById('hitungKar').textContent = desk.value.trim().length + '/30';
desk.addEventListener('input', hitungKar); hitungKar();

form.addEventListener('submit', e => {
  e.preventDefault();
  desk.value = desk.value.trim();
  if (!form.checkValidity()) {            // Bootstrap: tampilkan pesan error per kolom
    form.classList.add('was-validated');
    form.querySelector(':invalid').focus();
    return;
  }
  const v = id => document.getElementById(id).value.trim();
  const brief = { nama: v('nama'), email: v('email'), telepon: v('telepon'), usaha: v('usaha'),
                  anggaran: Number(v('anggaran')), deskripsi: v('deskripsi'), waktu: new Date().toLocaleString('id-ID') };

  // Simpan di browser (belum ada server)
  const daftar = JSON.parse(localStorage.getItem('kreasiva_brief') || '[]');
  daftar.push(brief);
  localStorage.setItem('kreasiva_brief', JSON.stringify(daftar));

  const teks = `Brief Proyek KREASIVA\nNama: ${brief.nama}\nEmail: ${brief.email}\nTelepon: ${brief.telepon}\n` +
               `Jenis usaha: ${brief.usaha}\nAnggaran: Rp${brief.anggaran.toLocaleString('id-ID')}\nKebutuhan: ${brief.deskripsi}`;
  document.getElementById('okNama').textContent = brief.nama;
  document.getElementById('okRingkas').textContent = teks;
  document.getElementById('okWa').href = `https://wa.me/${NO_WA}?text=${encodeURIComponent(teks)}`;
  document.getElementById('okMail').href = `mailto:${EMAIL}?subject=${encodeURIComponent('Brief Proyek - ' + brief.nama)}&body=${encodeURIComponent(teks)}`;
  new bootstrap.Modal('#modalOk').show();

  localStorage.removeItem('kreasiva_estimasi');
  form.reset(); form.classList.remove('was-validated'); hitungKar();
});
