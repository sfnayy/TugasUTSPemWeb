document.addEventListener("DOMContentLoaded", () => {
  const selectBuku = document.getElementById("buku");
  const jumlahInput = document.getElementById("jumlah");
  const totalHargaEl = document.getElementById("totalHarga");
  const hitungBtn = document.getElementById("hitungBtn");
  const formCheckout = document.getElementById("formCheckout");

  // Tampilkan semua buku dari data.js
  dataKatalogBuku.forEach((buku) => {
    const opt = document.createElement("option");
    opt.value = buku.kodeBarang;
    opt.textContent = `${buku.namaBarang} - Rp${buku.harga.toLocaleString(
      "id-ID"
    )}`;
    selectBuku.appendChild(opt);
  });

  // Ambil buku yang dipilih dari stok.html
  const kodeDipilih = localStorage.getItem("bukuDipilih");
  if (kodeDipilih) {
    selectBuku.value = kodeDipilih;
    localStorage.removeItem("bukuDipilih");
  }

  /// Hitung total harga
  hitungBtn.addEventListener("click", () => {
    const kode = selectBuku.value;
    const jumlah = parseInt(jumlahInput.value);
    const buku = dataKatalogBuku.find((b) => b.kodeBarang === kode);

    if (!kode || !jumlah || jumlah < 1 || !buku) {
      alert("⚠️ Lengkapi pilihan buku dan jumlahnya dulu ya!");
      return;
    }

    // ambil angka murni dari harga (hapus Rp dan titik)
    const hargaString = buku.harga.toString().replace(/[^\d]/g, "");
    const harga = Number(hargaString);
    const total = harga * jumlah;

    if (isNaN(total)) {
      alert("⚠️ Data harga tidak valid. Cek format di data.js!");
      return;
    }

    totalHargaEl.textContent = `Rp ${total.toLocaleString("id-ID")}`;
  });

  // Konfirmasi pesanan
  formCheckout.addEventListener("submit", (e) => {
    e.preventDefault();
    const kode = selectBuku.value;
    const jumlah = jumlahInput.value;
    const metode = document.getElementById("metode").value;

    if (!kode || !jumlah || !metode) {
      alert("⚠️ Lengkapi semua data sebelum konfirmasi!");
      return;
    }

    alert("✅ Pesanan kamu berhasil dikonfirmasi! Buku akan segera dikirim 📦");
    formCheckout.reset();
    totalHargaEl.textContent = "Rp 0";
  });
});
