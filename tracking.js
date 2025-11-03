document.addEventListener("DOMContentLoaded", () => {
  const inputKode = document.getElementById("kodeTracking");
  const cekBtn = document.getElementById("cekBtn");
  const hasilDiv = document.getElementById("hasilTracking");

  cekBtn.addEventListener("click", () => {
    const kodeInput = inputKode.value.trim().toUpperCase();
    hasilDiv.innerHTML = "";

    if (!kodeInput) {
      hasilDiv.innerHTML = `<p class="warning">⚠️ Masukkan kode paket terlebih dahulu!</p>`;
      return;
    }

    // Cari paket di dataTracking
    const hasil = Object.values(dataTracking).find(
      (item) => item.paket.toUpperCase() === kodeInput
    );

    if (!hasil) {
      hasilDiv.innerHTML = `<p class="warning">❌ Kode paket tidak ditemukan. Coba periksa kembali!</p>`;
      return;
    }

    const perjalananHTML = hasil.perjalanan
      .map(
        (item) => `
      <div class="log-item">
        <p><strong>${item.waktu}</strong></p>
        <p>${item.keterangan}</p>
      </div>
    `
      )
      .join("");

    hasilDiv.innerHTML = `
      <div class="tracking-result">
        <h3>📦 Kode Paket: ${hasil.paket}</h3>
        <p><strong>Nomor DO:</strong> ${hasil.nomorDO}</p>
        <p><strong>Nama Penerima:</strong> ${hasil.nama}</p>
        <p><strong>Status:</strong> ${hasil.status}</p>
        <p><strong>Ekspedisi:</strong> ${hasil.ekspedisi}</p>
        <p><strong>Tanggal Kirim:</strong> ${hasil.tanggalKirim}</p>
        <p><strong>Total:</strong> ${hasil.total}</p>
        <h4>Riwayat Perjalanan:</h4>
        <div class="riwayat">${perjalananHTML}</div>
      </div>
    `;
  });
});
