// Data tiap proyek. Kunci 1, 2, 3 sama dengan ?id= pada alamat
const data = {
  1: { judul: "Toko Buku Online", latar: "Pembeli sulit mencari buku kuliah. Proyek ini mencoba menyusun katalog yang mudah ditelusuri.", hasil: "Halaman katalog responsif. Saya belajar memakai sistem grid Bootstrap.", peran: "Desain dan front-end", alat: "HTML, CSS, Bootstrap", durasi: "3 minggu" },
  2: { judul: "Aplikasi Catatan Tugas", latar: "Tenggat tugas sering terlupa. Aplikasi ini mengumpulkannya dalam satu daftar.", hasil: "Tugas dapat ditambah dan ditandai selesai. Saya belajar event pada JavaScript.", peran: "Pengembang", alat: "HTML, JavaScript", durasi: "2 minggu" },
  3: { judul: "Poster Seminar Kampus", latar: "Panitia membutuhkan publikasi yang informatif untuk seminar.", hasil: "Satu poster dan materi media sosial. Saya belajar mengatur hierarki informasi.", peran: "Desainer", alat: "Canva", durasi: "1 minggu" }
};

// Membaca id dari alamat; jika tidak dikenal, pakai proyek 1
let id = new URLSearchParams(window.location.search).get("id");
if (!data[id]) id = "1";

for (const kunci in data[id]) {
  document.getElementById(kunci).textContent = data[id][kunci];
}
document.getElementById("jejak").textContent = data[id].judul;
document.getElementById("gambar").src = "img/proyek" + id + ".svg";
