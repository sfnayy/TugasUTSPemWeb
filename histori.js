// Dummy data histori
var dataTransaksi = [
  {
    nomorDO: "20230012",
    user: "Rina Wulandari",
    tanggal: "2025-08-25",
    total: "Rp 180.000",
    status: "Dalam Perjalanan",
  },
  {
    nomorDO: "20230013",
    user: "Agus Pranoto",
    tanggal: "2025-08-26",
    total: "Rp 220.000",
    status: "Selesai",
  },
];

// Render tabel histori
document.addEventListener("DOMContentLoaded", () => {
  const tbody = document.querySelector("#tabelHistori tbody");
  tbody.innerHTML = "";

  if (dataTransaksi.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4">Belum ada transaksi.</td></tr>`;
    return;
  }

  dataTransaksi.forEach((item) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><a href="#" class="detail-link" data-do="${item.nomorDO}">${item.nomorDO}</a></td>
      <td>${item.tanggal}</td>
      <td>${item.total}</td>
      <td>${item.status}</td>
    `;
    tbody.appendChild(row);
  });

  // Tambah event klik untuk lihat detail tracking
  document.querySelectorAll(".detail-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const kode = link.dataset.do;
      // Bisa redirect ke halaman tracking atau popup
      alert(`Klik untuk lihat detail tracking: ${kode}`);
    });
  });
});
