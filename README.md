# Praktikum 6 — JavaScript DOM dan Event 

## Dasar Teori Singkat
**Document Object Model (DOM)** merupakan representasi struktur HTML sebagai objek yang dapat diakses dan diubah menggunakan JavaScript. DOM memungkinkan JavaScript memperbarui konten, atribut, kelas CSS, dan merespons tindakan pengguna.

- `getElementById()` mengambil elemen berdasarkan id.
- `querySelector()` mengambil elemen pertama yang cocok dengan selector CSS.
- `querySelectorAll()` mengambil semua elemen yang cocok dengan selector CSS.
- `textContent` mengatur atau membaca teks.
- `addEventListener()` memasang fungsi yang merespons event.
- `classList.toggle()` menambahkan atau menghapus kelas secara bergantian.
- `event.preventDefault()` mencegah perilaku bawaan event, seperti reload halaman saat form disubmit.

## Langkah Kerja dan Hasil

### Latihan 1 — Mengubah teks dengan DOM
Memilih elemen menggunakan `getElementById()` lalu mengubah teks judul dan paragraf menggunakan `textContent`. Tekan tombol **Ubah teks**.
![Latihan 1](screenshot/Screenshot%202026-11-27%20145323.png)

### Latihan 2 — Event Click
Tombol dipasangi event `click` melalui `addEventListener()`. Saat ditekan, halaman menampilkan waktu klik.
![Latihan 2](screenshot/Screenshot%202026-11-27%20145432.png)

### Latihan 3 — Mengubah kelas dan gaya CSS
Tombol menggunakan `classList.toggle()` untuk bergantian menerapkan atau menghapus class `highlight` dan `teks-besar`.
![Latihan 3](screenshot/Screenshot%202026-11-27%20145507.png)
![Latihan 3](screenshot/Screenshot%202026-11-27%20145521.png)

### Latihan 4 — Event Input dan penghitung karakter
Event `input` digunakan untuk memperbarui jumlah karakter yang diketik secara langsung. Input dibatasi maksimal 40 karakter.
![Latihan 4](screenshot/Screenshot%202026-11-27%20145628.png)

### Latihan 5 — Validasi Form Pendaftaran
Form memeriksa nama, format email, dan usia berupa bilangan bulat antara 17 sampai 100. `preventDefault()` digunakan agar halaman tidak reload ketika form diperiksa.
![Form kosong](screenshot/Screenshot%202026-11-27%20145706.png)

#### Pengujian: email tidak valid
![Email tidak valid](screenshot/Screenshot%202026-11-27%20145746.png)

#### Pengujian: usia di luar rentang
![Usia tidak valid](screenshot/Screenshot%202026-11-27%20145848.png)

#### Pengujian: input valid
![Form valid](screenshot/Screenshot%202026-11-27%20145915.png)

### Latihan 6 — Daftar Tugas (To-do List)
Pengguna dapat menambahkan tugas, menandai tugas selesai/belum selesai, dan menghapus tugas. Teks tugas ditampilkan menggunakan `textContent`.
![To-do List](screenshot/Screenshot%202026-11-27%20145949.png)

## Mini Project — Form Pendaftaran Workshop
Mini project memiliki fungsi interaktif:
- Validasi nama minimal tiga karakter.
- Validasi format email.
- Validasi pemilihan sesi workshop.
- Penghitung karakter nama secara langsung.
- Event `change` untuk menampilkan sesi yang dipilih.
- Pesan kesalahan dan ringkasan pendaftaran berhasil.
- Tombol reset untuk mengosongkan form.

### Tampilan form
![Workshop form](screenshot/Screenshot%202026-11-27%20150034.png)

### Pengujian input tidak valid
![Workshop invalid](screenshot/Screenshot%202026-11-27%20150119.png)

### Pengujian pendaftaran berhasil
![Workshop success](screenshot/Screenshot%202026-11-27%20150204.png)

## Eksperimen Mandiri
### Eksperimen 1 — Menghapus satu item To-do List
Pada setiap tugas ditambahkan tombol **Hapus**. Tombol menggunakan event `click` untuk menghapus item dari daftar dengan `item.remove()`.
![Eksperimen 1](screenshot/Screenshot%202026-11-27%20150238.png)

### Eksperimen 2 — Nama minimal tiga karakter
Validasi pada mini project menolak nama yang kurang dari tiga karakter. Jika syarat tidak terpenuhi, pesan kesalahan ditampilkan.
![Eksperimen 2](screenshot/Screenshot%202026-11-27%20150455.png)

### Eksperimen 3 — Event change dropdown
Dropdown topik memanfaatkan event `change`. Ketika pilihan berubah, teks pada halaman ikut diperbarui.
![Eksperimen 3](screenshot/Screenshot%202026-11-27%20150525.png)

### Eksperimen 4 — Menyembunyikan dan menampilkan paragraf
Tombol mengubah class `hidden` pada paragraf. Class tersebut menggunakan CSS `display: none` untuk menyembunyikan elemen.
![Eksperimen 4](screenshot/Screenshot%202026-11-27%20150601.png)
![Eksperimen 4](screenshot/Screenshot%202026-11-27%20150615.png)

### Eksperimen 5 — Script di head tanpa defer
Jika script dijalankan di bagian `<head>` sebelum elemen HTML selesai diparsing dan tanpa `defer`, JavaScript dapat mencoba memilih elemen yang belum tersedia. Akibatnya, nilai pemilihan elemen dapat berupa `null` dan operasi berikutnya berpotensi menghasilkan error. Atribut `defer` membuat script dijalankan setelah HTML selesai diparsing. Pada praktikum ini script dihubungkan dengan `defer` agar elemen tersedia saat kode dijalankan.


## Pertanyaan Evaluasi

### 1. Apa yang dimaksud dengan DOM dan apa manfaatnya?
DOM (Document Object Model) adalah representasi dokumen HTML dalam bentuk objek dan struktur yang dapat diakses oleh JavaScript. DOM bermanfaat untuk memilih elemen, mengubah konten, mengatur atribut dan class, serta membuat halaman merespons interaksi pengguna.

### 2. Apa perbedaan getElementById(), querySelector(), dan querySelectorAll()?
- `getElementById()` memilih satu elemen berdasarkan nilai id.
- `querySelector()` memilih elemen pertama yang sesuai dengan selector CSS.
- `querySelectorAll()` memilih seluruh elemen yang sesuai dengan selector CSS dan mengembalikan NodeList.

### 3. Apa fungsi addEventListener() dan sebutkan tiga contoh event?
`addEventListener()` digunakan untuk memasang fungsi yang akan dijalankan ketika suatu event terjadi pada elemen. Contoh event yaitu `click`, `input`, dan `submit` (contoh lainnya: `change`, `keydown`, dan `mouseover`).

### 4. Mengapa event.preventDefault() digunakan pada event submit form?
`event.preventDefault()` mencegah tindakan bawaan browser ketika form disubmit, misalnya reload halaman, sehingga data dapat diperiksa dan pesan validasi ditampilkan terlebih dahulu menggunakan JavaScript.

### 5. Apa perbedaan textContent dan innerHTML dari sisi penggunaan dan keamanan?
`textContent` membaca atau mengatur teks biasa pada elemen. `innerHTML` membaca atau mengatur konten HTML termasuk markup. `textContent` lebih aman untuk menampilkan teks dari pengguna karena teks tidak diproses sebagai HTML, sedangkan penggunaan `innerHTML` terhadap input yang tidak dipercaya dapat menimbulkan risiko injeksi HTML atau XSS.

### 6. Bagaimana classList.toggle() membantu mengubah tampilan elemen?
`classList.toggle()` menambahkan class jika class belum ada dan menghapusnya jika sudah ada. Cara ini memudahkan perubahan tampilan secara bergantian, misalnya mengaktifkan highlight atau menyembunyikan paragraf.

### 7. Sebutkan minimal tiga skenario pengujian validasi form.
1. Seluruh input kosong: tampil pesan nama wajib diisi.
2. Email dengan format salah: tampil pesan email tidak valid.
3. Usia di bawah 17 atau di atas 100: tampil pesan rentang usia.
4. Data lengkap dan valid: tampil pesan validasi berhasil.

## Kesimpulan
Pada praktikum ini, DOM digunakan untuk memilih dan mengubah elemen HTML. Event handling memungkinkan halaman merespons tindakan pengguna. Validasi form digunakan untuk memeriksa data sebelum diproses, sedangkan mini project menggabungkan validasi, penghitung karakter, pilihan sesi, pesan status, dan reset form. To-do List juga menerapkan penambahan, penandaan selesai, dan penghapusan tugas.