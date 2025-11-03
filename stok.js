// Tunggu semua elemen HTML termuat dulu
document.addEventListener("DOMContentLoaded", () => {
  const tableBody = document.querySelector("#tabelBuku tbody");
  const modal = document.getElementById("modalTambah");
  const openModalBtn = document.getElementById("openModalBtn");
  const tambahBtn = document.getElementById("tambahBtn");

  // 1️⃣ Tampilkan data awal dari data.js
  dataKatalogBuku.forEach((buku) => {
    tambahBarisTabel(buku);
  });

  // 2️⃣ Buka modal saat klik tombol "Tambah Buku"
  openModalBtn.addEventListener("click", () => {
    modal.style.display = "flex";
  });

  // 3️⃣ Tutup modal saat klik area luar atau tombol close
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // 4️⃣ Event klik tombol "Tambah" di dalam modal
  tambahBtn.addEventListener("click", () => {
    const kode = document.getElementById("kode").value.trim();
    const nama = document.getElementById("nama").value.trim();
    const jenis = document.getElementById("jenis").value.trim();
    const edisi = document.getElementById("edisi").value.trim();
    const stok = document.getElementById("stok").value.trim();
    const harga = document.getElementById("harga").value.trim();

    // Validasi input
    if (!kode || !nama || !jenis || !edisi || !stok || !harga) {
      alert("⚠️ Harap isi semua kolom sebelum menambahkan buku!");
      return;
    }

    // Buat objek buku baru
    const bukuBaru = {
      kodeBarang: kode,
      namaBarang: nama,
      jenisBarang: jenis,
      edisi,
      stok,
      harga,
    };

    // Tambahkan baris ke tabel DOM (langsung manipulasi HTML)
    tambahBarisTabel(bukuBaru);

    // Kosongkan input & tutup modal
    closeModal();
  });

  // 🔧 Fungsi menambah baris ke tabel DOM
  function tambahBarisTabel(buku) {
    const tr = document.createElement("tr");

    tr.innerHTML = `
    <td><img src="img/${buku.cover}" alt="${buku.namaBarang}" class="cover-img"></td>
    <td>${buku.kodeBarang}</td>
    <td>${buku.namaBarang}</td>
    <td>${buku.jenisBarang}</td>
    <td>${buku.edisi}</td>
    <td>${buku.stok}</td>
    <td>${buku.harga}</td>
    <td>
      <button class="pesan-btn" onclick="pesanBuku('${buku.kodeBarang}')">Pesan</button>
    </td>
  `;
    tableBody.appendChild(tr);
  }

  // 🔧 Fungsi menutup modal
  function closeModal() {
    modal.style.display = "none";
    document
      .querySelectorAll(".modal-stok input")
      .forEach((inp) => (inp.value = ""));
  }
});
// Fungsi global untuk tombol "Pesan"
function pesanBuku(kode) {
  console.log("Klik tombol pesan:", kode); // debug biar tau udah kepencet
  localStorage.setItem("bukuDipilih", kode);
  window.location.href = "checkout.html";
}
