Nama        : Michell P C Sihombing
NIM         : 41426017
Prodi       : DIV Teknologi Rekayasa Perangkat Lunak


FIXTURE STABIL
- pada tahap ini,mmebuat data/kegiatan.json

HTML STATUS DAN DAFTAR
- membuat button "Muat Kegiatan" dengan id "muat". 
- Dibuat elemen <p id="pesan" role="status"> untuk menampilkan status atau pesan error.
- Dibuat elemen <ul id="daftar"> sebagai tempat daftar kegiatan ditampilkan.


FETCH DENGAN ASYNC
- Fungsi muat() dibuat dengan async/await dan dipanggil saat tombol diklik.
- Data diambil dengan fetch("./data/kegiatan.json").
- Status respons diperiksa dengan r.ok. Jika gagal, dilempar Error berisi kode HTTP.
- Hasil dibaca dengan r.json(), seluruh proses dibungkus try...catch.
- Jika terjadi error, #pesan diisi "Gagal memuat" dan detail error dicatat di Console.

VALIDASI DAN RENDER
- kegiatan.json diubah menjadi satu object {"judul": "Belajar JavaScript"}.
- Console menunjukkan data diterima sebagai object, bukan array.
- Hasil yang diharapkan: ditolak oleh Array.isArray dengan pesan "Data harus array", dan daftar tidak dirender.
- kegiatan.json diisi tiga judul berisi <b>, <img onerror>, dan <script>.
- Console menunjukkan ketiganya diterima sebagai string biasa.
- Hasil yang diharapkan: ketiganya tampil apa adanya sebagai teks di daftar, tanpa huruf tebal, gambar rusak, atau popup alert.