//week 12 sesi 2
//menyiapkan state
const KEY = "pswi.peserta.v1";

function simpan() {
try {
 localStorage.setItem(KEY, JSON.stringify(peserta));
 } catch (error) {
 pesan.textContent = "Gagal menyimpan data lokal.";
 }
}



function muat() {
 const teks = localStorage.getItem(KEY);
 if (!teks) return null;
 try {
 return JSON.parse(teks);
 } catch {
 return null;
 }
}


//SESI 02
//text dan elemen baru (4)
const daftar = document.querySelector("#daftar");
const li = document.createElement("li");
li.textContent = "<b>Rina</b>";
daftar.append(li);

//state dan render
let peserta = muat() ?? [{ id: 1, nama: "Rina" }, { id: 2, nama: "Budi" }];

function render() {
 daftar.replaceChildren();
 for (const p of peserta) {
 const li = document.createElement("li");
 li.textContent = p.nama; daftar.append(li);

 //tombol hapus saat render
 const btn = document.createElement("button");
btn.type = "button"; btn.textContent = "Hapus";
btn.dataset.id = String(p.id);
li.append(btn);
 }
}

//keadaan kosong
const pesan = document.querySelector("#pesan");
pesan.textContent = peserta.length ? "": "Belum ada peserta";



//week 12 sesi 2
try {
  const raw = localStorage.getItem(KEY);   // ambil teks dari storage
  if (raw !== null) {                      // null = belum pernah disimpan, lewati
    const data = JSON.parse(raw);          // ubah teks jadi array (bisa error)
    if (!Array.isArray(data) || !data.every(p =>
      Number.isInteger(p.id) && p.id > 0 && typeof p.nama === "string")) {
      throw new Error("Data peserta tidak sesuai");   // bentuk salah → anggap rusak
    }
    peserta = data;                        // lolos validasi → pakai
  }
} catch (error) {
  peserta = []; pesan.textContent = "Data lokal bermasalah. Periksa/reset key latihan.";
}
if (!pesan.textContent) pesan.textContent = peserta.length ? "": "Belum ada peserta";
render();



//SESI 03
//tambah peserta
const form = document.querySelector("#form-peserta");
let berikutnya = Math.max(0, ...peserta.map(p => p.id)) + 1;
form.addEventListener("submit", event => {
 event.preventDefault();
 const nama = String(new FormData(form).get("nama") ?? "").trim();
 if (!nama) { pesan.textContent = "Nama harus diisi"; return; }
 peserta.push({ id: berikutnya++, nama });
 simpan();
 render(); form.reset();
});



//delegation dan pengujian
daftar.addEventListener("click", event => {
 const btn = event.target.closest("button[data-id]");
 if (!btn || !daftar.contains(btn)) return;
 const id = Number(btn.dataset.id);
 peserta = peserta.filter(p => p.id !== id);
 simpan();
 render();
});



//week 12 sesi 2
function ubahNama(id, nama) {
 const bersih = nama.trim(); if (!bersih) return false;
 peserta = peserta.map(p => p.id === id ? { ...p, nama: bersih } : p);
 simpan(); render(); return true;
}

//memanggil agar tampil di console devtools
console.log(ubahNama(9, ""))