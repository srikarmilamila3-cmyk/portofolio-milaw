# Catatan Diskusi: UTS Website Portofolio Mahasiswa
Terakhir diperbarui: 26 Desember 2026

## Cara melanjutkan di akun lain
Unggah file ini, `portofolio.zip`, dan instruksi UTS, lalu tulis: "Lanjutkan diskusi dari point.md".
Minta juga agar setiap poin diskusi tetap dicatat di point.md, terutama sebelum limit.

## Poin 1: Permintaan
- Tema: portofolio mahasiswa. Minta kode lengkap sesuai instruksi UTS.
- Ketentuan: HTML, CSS, Bootstrap 5, JavaScript; minimal 5 halaman saling terhubung; responsif;
  validasi login dengan JS; deploy GitHub Pages; yang dikumpulkan URL website aktif.
- AI boleh sebagai alat bantu, tetapi kode wajib dipahami (akan ditanya dosen).
- Website tidak boleh meniru tutorial LMS (PTI Digital Studio, Komunitas dan Artikel).

## Poin 2: Yang sudah dibuat
- index.html (Beranda), proyek.html (daftar), detail.html (detail), tentang.html, login.html
- css/style.css, js/login.js, js/detail.js, img/*.svg
- Desain: biru tua #24337a, aksen kuning #f2b134, font Bricolage Grotesque, hero bergaris buku tulis
- Login: email wajib dan berformat benar, password minimal 8 karakter

## Poin 3: Yang harus dikerjakan sendiri
- [ ] Ganti nama, prodi, universitas, riwayat pendidikan, email
- [ ] Ganti 3 proyek CONTOH dengan proyek asli (proyek.html dan js/detail.js)
- [ ] Ganti gambar di img/ dengan foto/tangkapan layar asli
- [ ] Coba di HP dan uji login
- [ ] Deploy ke GitHub Pages, cek URL di mode penyamaran

## Poin 4: Bahan belajar untuk tanya jawab
- Bootstrap: navbar + collapse (menu HP), container/row/col (grid), card, btn, badge, breadcrumb,
  list-group, form-control, alert, invalid-feedback
- preventDefault(): mencegah form terkirim/halaman dimuat ulang
- trim(): membuang spasi di awal dan akhir
- Regex polaEmail: teks, @, teks, titik, teks
- classList.toggle: menambah/menghapus is-invalid dan is-valid
- detail.js: membaca ?id= dengan URLSearchParams lalu mengisi elemen

## Poin 5: Deploy
1. Buat repository publik di GitHub.
2. Unggah ISI folder portofolio (index.html harus di paling luar).
3. Settings > Pages > Deploy from a branch > main > / (root) > Save.
4. Kumpulkan https://username.github.io/nama-repository/
