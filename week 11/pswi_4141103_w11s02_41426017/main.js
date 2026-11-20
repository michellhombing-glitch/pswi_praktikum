const tombol = document.querySelector("#muat");
const pesan = document.querySelector("#pesan");
const daftar = document.querySelector("#daftar");
async function muat() {
 try {
 const r = await fetch("./data/kegiatan.json");
 if (!r.ok) throw new Error(`HTTP ${r.status}`);
 const data = await r.json(); console.log(data);
 } catch (error) { pesan.textContent = "Gagal memuat"; console.error(error); }
}
tombol.addEventListener("click", muat);


