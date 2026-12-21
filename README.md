# Pek Tugasan 2027 — SMK Bandar Putra Segamat

Web app statik (HTML, CSS, JavaScript biasa) untuk guru membuka "pek" kad tugasan 2027 mereka.

## Fail
- `index.html`, `style.css`, `app.js` — app
- `ilustrasi.js` — ilustrasi kartun SVG bagi setiap jenis tugasan
- `data/kad.js` — semua kad tugasan (diekstrak daripada Buku Pengurusan 2027)
- `data/pin.js` — **hash** PIN sahaja (SHA-256 + garam). Tiada nombor IC.
- `img/logo.png` — logo sekolah

## Mengemas kini PIN
1. Buka `penjana-pin.html` (disimpan di luar repo) di komputer anda.
2. Isi IC / 4 digit terakhir setiap guru, tekan **Jana pin.js**.
3. Gantikan `data/pin.js` dalam repo dengan fail yang dimuat turun.

Nombor IC tidak pernah masuk ke repo. Nota: PIN 4 digit hanya ada 10,000 kemungkinan, jadi hash ini melindungi nombor IC tetapi bukan kunci yang kuat.

## Deploy
Settings → Pages → Deploy from branch → `main` / root.
