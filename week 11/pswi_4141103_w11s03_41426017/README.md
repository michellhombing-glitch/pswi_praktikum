Nama        : Michell P C Sihombing
NIM         : 41426017
Prodi       : DIV Tekonologi Rekayasa Perangkat Lunak

LOADING DAN FINALLY
- fungsi muat() dijalankan, tombol langsung dinonaktifkan (tombol.disabled = true) agar tidak terjadi request ganda. teks status diubah menjadi "Memuat Data.." dan daftar dikosongkan dengan daftar.replaceChildren() agar data lama tidak dianggap data baru.

- melakukan await fetch("./data/kegiatan.json") dan memeriksa r.ok; jika status HTTP gagal, dilempar Error agar masuk ke blok catch.

- Mengurai respons menjadi JSON (await r.json()) dan memvalidasi bahwa data berupa Array (Array.isArray(data)).

- Melakukan iterasi pada setiap item k untuk memastikan typeof k.judul === "string", lalu membuat elemen <li> dan menambahkannya ke daftar.

- Blok catch menampilkan "Gagal memuat" pada elemen pesan dan mencetak detail error ke Console.

- Blok finally selalu dijalankan—baik saat sukses maupun gagal—untuk mengembalikan tombol.disabled = false.


EMPTY DAN PESAN SUKSES
memasukkan code sesuai pada modul,dan uji belum ada kegiatan, dengan membuat [] data kosong pada kegiatan.json. maka hasil yang di web akan memunculkan teks "Belum Ada Kegiatan"



4.1 kosong di kegiatan.json