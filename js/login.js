// Mengambil elemen HTML berdasarkan id
const form = document.getElementById("formLogin");
const email = document.getElementById("email");
const password = document.getElementById("password");
const pesan = document.getElementById("pesan");

// Menandai input salah/benar, lalu mengembalikan true jika benar
function cek(input, idError, teksError) {
  document.getElementById(idError).textContent = teksError;
  input.classList.toggle("is-invalid", teksError !== "");
  input.classList.toggle("is-valid", teksError === "");
  return teksError === "";
}

function tampilkanPesan(jenis, teks) {
  pesan.className = "alert alert-" + jenis;
  pesan.textContent = teks;
}

form.addEventListener("submit", function (event) {
  // Mencegah halaman dimuat ulang / form terkirim
  event.preventDefault();

  const nilaiEmail = email.value.trim();
  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let errorEmail = "";
  let errorPassword = "";

  if (nilaiEmail === "") {
    errorEmail = "Email tidak boleh kosong.";
  } else if (!polaEmail.test(nilaiEmail)) {
    errorEmail = "Format email belum benar, contoh: nama@contoh.com";
  }

  if (password.value === "") {
    errorPassword = "Password tidak boleh kosong.";
  } else if (password.value.length < 8) {
    errorPassword = "Password minimal 8 karakter.";
  }

  const emailBenar = cek(email, "errorEmail", errorEmail);
  const passwordBenar = cek(password, "errorPassword", errorPassword);

  if (emailBenar && passwordBenar) {
    tampilkanPesan("success", "Validasi berhasil. Selamat datang, " + nilaiEmail);
  } else {
    tampilkanPesan("danger", "Login belum bisa diproses. Periksa input yang ditandai.");
  }
});

// Menampilkan atau menyembunyikan password
document.getElementById("lihat").addEventListener("change", function () {
  password.type = this.checked ? "text" : "password";
});
