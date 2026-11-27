// LATIHAN 1 — Manipulasi teks DOM
const judul = document.getElementById("judul");
const pesan = document.getElementById("pesan");
document.getElementById("tombolAksi").addEventListener("click", function () {
  judul.textContent = "Belajar JavaScript DOM";
  pesan.textContent = "Konten berhasil diubah oleh JavaScript.";
});

// LATIHAN 2 — Event click dan waktu
const pesanKlik = document.getElementById("pesanKlik");
document.getElementById("tombolKlik").addEventListener("click", function () {
  pesanKlik.textContent = "Tombol diklik pada " + new Date().toLocaleTimeString();
});

// LATIHAN 3 — classList.toggle()
const teksGaya = document.getElementById("teksGaya");
document.getElementById("tombolGaya").addEventListener("click", function () {
  teksGaya.classList.toggle("highlight");
  teksGaya.classList.toggle("teks-besar");
});

// LATIHAN 4 — Penghitung karakter
const namaInput = document.getElementById("namaInput");
const jumlahKarakter = document.getElementById("jumlahKarakter");
namaInput.addEventListener("input", function () { jumlahKarakter.textContent = namaInput.value.length; });

// LATIHAN 5 — Validasi form
const form = document.getElementById("formPendaftaran");
const pesanForm = document.getElementById("pesanForm");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const usiaInput = document.getElementById("usia").value;
  const usia = Number(usiaInput);
  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  pesanForm.className = "notice error";
  if (nama === "") pesanForm.textContent = "Nama wajib diisi.";
  else if (!polaEmail.test(email)) pesanForm.textContent = "Masukkan email yang valid.";
  else if (usiaInput === "" || !Number.isInteger(usia) || usia < 17 || usia > 100) pesanForm.textContent = "Usia harus berupa bilangan bulat 17–100.";
  else { pesanForm.textContent = "Validasi berhasil. Form siap diproses."; pesanForm.className = "notice success"; form.reset(); }
});

// LATIHAN 6 — To-do list (tandai selesai dan hapus item)
const inputTugas = document.getElementById("inputTugas");
const tambahTugas = document.getElementById("tambahTugas");
const daftarTugas = document.getElementById("daftarTugas");
const pesanTugas = document.getElementById("pesanTugas");
function buatTugas() {
  const teks = inputTugas.value.trim();
  if (teks === "") { pesanTugas.textContent = "Tulis tugas terlebih dahulu."; pesanTugas.className = "error"; return; }
  const item = document.createElement("li");
  const label = document.createElement("span");
  const selesai = document.createElement("button");
  const hapus = document.createElement("button");
  label.textContent = teks + " "; selesai.type = "button"; selesai.textContent = "Tandai selesai";
  selesai.addEventListener("click", function () { item.classList.toggle("selesai"); selesai.textContent = item.classList.contains("selesai") ? "Batalkan selesai" : "Tandai selesai"; });
  hapus.type = "button"; hapus.textContent = "Hapus"; hapus.className = "secondary";
  hapus.addEventListener("click", function () { item.remove(); pesanTugas.textContent = "Tugas dihapus."; });
  item.append(label, selesai, hapus); daftarTugas.appendChild(item); inputTugas.value = ""; pesanTugas.textContent = "Tugas ditambahkan."; inputTugas.focus();
}
tambahTugas.addEventListener("click", buatTugas);
inputTugas.addEventListener("keydown", function (event) { if (event.key === "Enter") buatTugas(); });

// MINI PROJECT — Form workshop: validasi, counter, change, reset, ringkasan
const formWorkshop = document.getElementById("formWorkshop");
const namaWorkshop = document.getElementById("namaWorkshop");
const emailWorkshop = document.getElementById("emailWorkshop");
const sesiWorkshop = document.getElementById("sesiWorkshop");
const counterWorkshop = document.getElementById("counterWorkshop");
const pilihanSesi = document.getElementById("pilihanSesi");
const hasilWorkshop = document.getElementById("hasilWorkshop");
namaWorkshop.addEventListener("input", function () { counterWorkshop.textContent = namaWorkshop.value.length; });
sesiWorkshop.addEventListener("change", function () { pilihanSesi.textContent = sesiWorkshop.value ? "Sesi pilihan: " + sesiWorkshop.value : "Belum ada sesi yang dipilih."; });
formWorkshop.addEventListener("submit", function (event) {
  event.preventDefault();
  const nama = namaWorkshop.value.trim(); const email = emailWorkshop.value.trim(); const sesi = sesiWorkshop.value;
  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  hasilWorkshop.className = "notice error";
  if (nama.length < 3) hasilWorkshop.textContent = "Nama harus diisi minimal 3 karakter.";
  else if (!polaEmail.test(email)) hasilWorkshop.textContent = "Masukkan alamat email yang valid.";
  else if (!sesi) hasilWorkshop.textContent = "Silakan pilih sesi workshop.";
  else { hasilWorkshop.className = "notice success"; hasilWorkshop.textContent = "Pendaftaran berhasil! Ringkasan: " + nama + " (" + email + "), sesi " + sesi + "."; }
});
formWorkshop.addEventListener("reset", function () { setTimeout(function () { counterWorkshop.textContent = "0"; pilihanSesi.textContent = "Sesi yang dipilih akan ditampilkan di sini."; hasilWorkshop.textContent = "Form telah direset."; hasilWorkshop.className = "notice"; }, 0); });

// EKSPERIMEN MANDIRI 3 — Event change dropdown
const dropdownEksperimen = document.getElementById("dropdownEksperimen");
dropdownEksperimen.addEventListener("change", function () { document.getElementById("hasilDropdown").textContent = dropdownEksperimen.value ? "Topik yang dipilih: " + dropdownEksperimen.value : "Belum ada pilihan."; });

// EKSPERIMEN MANDIRI 4 — hide/show paragraf dengan class
const paragrafToggle = document.getElementById("paragrafToggle");
document.getElementById("toggleParagraf").addEventListener("click", function () { paragrafToggle.classList.toggle("hidden"); });
