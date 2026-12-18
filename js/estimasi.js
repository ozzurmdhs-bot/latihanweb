// Data paket: ubah angka di sini jika data modul berbeda
const PAKET = {
  logo:    { nama: 'Paket Logo dan Identitas', harga: 1200000, hari: 5,  revisi: 2 },
  landing: { nama: 'Paket Landing Page',       harga: 2500000, hari: 7,  revisi: 3 },
  website: { nama: 'Paket Website UMKM',       harga: 6000000, hari: 14, revisi: 4 }
};
const KODE_PROMO = 'UMKMBABEL', DISKON = 0.10, PRIORITAS = 0.20;
const $ = id => document.getElementById(id);
const rp = n => 'Rp' + Math.round(n).toLocaleString('id-ID');

const q = new URLSearchParams(location.search).get('paket');
if (PAKET[q]) $('paket').value = q;

function hitung() {
  const p = PAKET[$('paket').value];
  let sub = p.harga, revisi = p.revisi;
  document.querySelectorAll('.addon').forEach(i => {
    let n = Math.min(10, Math.max(0, parseInt(i.value) || 0));
    i.value = n;
    sub += n * Number(i.dataset.harga);
    if (i.id === 'revisi') revisi += n;
  });
  const pri = $('prioritas').checked ? sub * PRIORITAS : 0;
  const kode = $('promo').value.trim().toUpperCase();
  const promoOk = kode === KODE_PROMO;
  const dis = promoOk ? sub * DISKON : 0;
  const total = sub + pri - dis;

  $('rSub').textContent = rp(sub);
  $('rPri').textContent = rp(pri);
  $('rDis').textContent = (dis ? '− ' : '') + rp(dis);
  $('rTotal').textContent = rp(total);
  $('rHari').textContent = p.hari + ' hari';
  $('rRev').textContent = revisi + ' kali';
  const info = $('promoInfo');
  info.textContent = !kode ? '' : promoOk ? 'Kode promo berlaku: diskon 10%.' : 'Kode promo tidak dikenal.';
  info.className = 'small mt-2 mb-0 ' + (promoOk ? 'text-success' : 'text-danger');
  localStorage.setItem('kreasiva_estimasi', `${p.nama}, total ${rp(total)}, durasi ${p.hari} hari, ${revisi} kali revisi`);
}
$('btnHitung').addEventListener('click', hitung);
document.querySelectorAll('select, input').forEach(el => el.addEventListener('input', hitung));
hitung();
