# Website Portofolio — Panduan

## Isi folder
| File | Fungsi |
|---|---|
| `index.html` | Kerangka halaman (tidak perlu diubah) |
| `styles.css` | Desain & warna |
| `app.js` | Interaksi: menu, filter, detail proyek |
| `content.js` | **Semua isi website. Edit file ini saja.** |
| `assets/projects/` | Tempat gambar karya asli |

## 1. Melengkapi isi
1. Buka `content.js`.
2. Setiap teks yang diawali `TODO:` tampil sebagai kotak kuning **Lengkapi** di website. Ganti dengan data asli kamu (hapus juga kata `TODO:`).
3. Gambar karya: simpan di `assets/projects/` (format .jpg/.png/.webp, rasio 4:5 ideal, ukuran < 500 KB per gambar), lalu isi:
   ```js
   images: ["assets/projects/pansus-1.jpg", "assets/projects/pansus-2.jpg"],
   links: [{ label: "Lihat di Instagram", url: "https://instagram.com/p/..." }]
   ```
4. Foto profil: `photo: "assets/foto-profil.jpg"`.
   CV: unggah PDF ke Google Drive → Bagikan → "Siapa saja yang memiliki link" → salin link ke `cv: "..."`,
   atau taruh PDF di folder `assets/` lalu tulis `cv: "assets/CV-Nama.pdf"`.
5. Artikel: screenshot artikel simpan di `assets/articles/`, lalu isi bagian `articles` (judul, media, tanggal, `url`, `image`).
   Untuk artikel kedua dan seterusnya, salin satu blok `{ ... }` lalu ubah isinya.
6. Isi `email` dan `linkedin` di bagian `contact`.
7. Jika semua `TODO:` sudah hilang, banner "Mode draf" otomatis hilang.

Prinsip: hanya tulis angka/hasil yang bisa kamu buktikan (screenshot insight, laporan, atau tautan).

## 2. Mendapatkan link publik untuk CV & LinkedIn

### Opsi A — GitHub Pages (gratis, link rapi: `username.github.io`) — direkomendasikan
1. Buat akun di github.com. Pilih username profesional (mis. nama kamu) karena akan menjadi alamat website.
2. Klik **New repository**, beri nama persis `username.github.io` (ganti `username`), pilih **Public**, lalu **Create**.
3. Klik **uploading an existing file**, seret semua isi folder ini (index.html, styles.css, app.js, content.js, folder assets), lalu **Commit changes**.
4. Buka **Settings → Pages**. Pada *Source* pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**.
5. Tunggu 1–3 menit. Website tampil di `https://username.github.io`.
6. Untuk memperbarui: upload ulang file yang berubah di repository yang sama; website ikut berubah.

### Opsi B — Netlify Drop (paling cepat, tanpa akun Git)
1. Buka app.netlify.com/drop, seret folder `portfolio` ke halaman itu.
2. Buat akun gratis agar situs tidak hilang, lalu ubah nama situs di **Site configuration → Change site name** menjadi mis. `namakamu-portfolio` → `https://namakamu-portfolio.netlify.app`.

### Opsi C — Domain sendiri (opsional, berbayar ±Rp150–200 rb/tahun untuk .com/.id)
Beli domain (mis. `namakamu.com`), lalu sambungkan ke GitHub Pages (Settings → Pages → Custom domain) atau Netlify (Domain management).

## 3. Mencantumkan link
- **CV:** tulis di header bawah nama, mis. `Portofolio: namakamu.github.io` (tanpa `https://` agar ringkas, tapi jadikan hyperlink).
- **LinkedIn:** Profil → *Add section* → *Featured* → *Add a link*, tempel URL website. Tambahkan juga di *Contact info → Website* (pilih jenis "Portfolio").
- Cek link di HP dan laptop sebelum dikirim ke recruiter.
