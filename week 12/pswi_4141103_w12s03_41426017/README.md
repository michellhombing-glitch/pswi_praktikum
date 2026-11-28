Nama    : Michell P C Sihombing
NIM     : 41426017
Prodi   : DIV Teknologi Rekayasa Perangkat Lunak
ddeskripsi : dubbuging, audit kualitas, dan deployment statis


REGRESI DENGAN DEBUGGER
- memeriksa nilai id dan array di application pada devtools.
- dari langkah-langkah pengujian tersebut terlihat bahwa penghapusan data dilakukan lewat event delegation. data difilter terlebih dari array terlebih dulu, lalu disimpan kepeyimpanan, dan  terakhir ditampilkan ulang lewat render(), sehingga tampilan baru berubah(terhapus) setelah render dipanggil dengan memencet tombol f10.

KEAMANAN DAN AKSESIBILITAS
- menampilkan nama  <b>Rina</b> setelah di tambahkan ke peserta apakah bold bold atau tidak, ketika bold maka terjadi kesalahan. sesuai bukti yang saya berikan pada teks tersebut tidak terjadi kesalahan.
- pengujian pada tab/shift + enter berjalan dengan baik. saya menguji tab berada pada kolom tambahkan tanpa memasukkan nama, maka akan diberi perintah "Harap isi bidang ini"

BESELINE KUALITAS
- menjalankan lighthouse pada devtools. setelah dilakukan pengujian hasil  ynag didapat yaitu performance 100, accessibility 100, dan best practices 96.
- agar best practices menjadi 100 saya menambahkan data kosong <link rel="icon" href="data:,"> digunakan untuk mencegah browser melakukan perintah otomatis (request) ke file favicon.ico yang belum ada, karena error tersebut memicu pesan merah di console dan menurunkan skor best practices menjaadi 96.
- mengapa harus ada favicon.ico dari bawaan, setiap membuka halaman web (termasuk 127.0.0.1:5500), browser akan otomatis mencari file icon tab bernama favicon.ico di folder utama proyekmu.
- fungsi dari href="data" untuk memberi tau bahwa icon tab ini sengaja diisi dengan data kosong yang sah (bukan alamat file yang hilang atau kosong).

AI USE STATEMENT :
saya menggunakan ai untuk memahami proses pengujian yang diberi dan membantu mencari kurang dari best practices.
