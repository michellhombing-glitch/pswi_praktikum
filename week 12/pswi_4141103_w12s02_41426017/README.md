Nama    : Michell P C Sihombing
NIM     : 41426017
Prodi   : DIV Teknologi Rekayasa Perangkat Lunak
deskripsi : CRUD dan Pemulihan State Web Storage

MENYIAPKAN STATE
- code pada modul digunakan untuk menyimpan data daftar peserta (ppeserta) ke penyimpanan lokal browser (lokalStorage) agar perubahan data tidak hilang saat di refresh.
- comst KEY="pswi.peserta.v1"; lokalStorage menyimpan data key- value.  
- JSON.stringify(peserta), lokalStorage hanya bisa menyimpan string. array/objek harus di ubah ke teks JSON dulu.
- localStorage adalah penyimpanan di browser
- localStorage.setItem(KEY, ...), menyimpan string dibawah nama KEY. 
- hasil yang ada di devtools akan memunculkann pswi.peserta.v1, melihatnya di devtools  application-local storage-http://127.0.0.1:5500.


MEMBACA DAN MEMVALIDASI
- mengambil data dari no 3 dengan localStorage.getItem(KEY). maka data yang diambil adalah KEY.
- disini  membaca data  kembali saat halaman dibuka, dan memeriksa apakah isi masih benar sebelum dipakai.


ID DAN UPDATE
- code inni untuk penghitung id baru (berikutnya) 
- fungsi ubahNama(id, nama) untuk mengubah nama satu peserta berdasarkan id-nya
- jika memanggil ubahNama(10, baby noy) di console akan menampilkan true karena data peserta ada pada localStorage. jika ubahNama(10, " ") maka diconsole akan menampilkan false


RUSAK DAN RESET TERARAH
- code ini untuk menguji ketahanan, dengan sengaja merusak data di localStorage.
- JSON.parse("bukan-json") akan melempar error (SyntaxError).
- localStorage.setItem("pswi.peserta.v1", "bukan-json"); jika dimasukkan pada console di devtools maka akan menampilkan value bukan-json dan pada tampilan web menampilkan data lokal bermasalah. periksa/reset key latihan.
- localStorage.removeItem("pswi.peserta.v1"); jika dimasukkan pada console di devtools maka dari uji coba bukan-json akan mengembalikan kondisi awal.
