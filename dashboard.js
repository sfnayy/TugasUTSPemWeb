document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("userLogin"));

  if (!user) {
    alert("Kamu belum login!");
    window.location.href = "login.html";
    return;
  }

  // Greeting otomatis
  const greetingEl = document.getElementById("greeting");
  const userRoleEl = document.getElementById("userRole");
  const jam = new Date().getHours();

  let waktu = "";
  if (jam < 12) waktu = "pagi 🌅";
  else if (jam < 18) waktu = "siang 🌞";
  else waktu = "malam 🌙";

  greetingEl.textContent = `Selamat ${waktu}, ${user.nama}!`;
  userRoleEl.textContent = `Role: ${user.role}`;

  // Sembunyikan menu admin kalau bukan admin
  if (user.role !== "Admin") {
    document.querySelectorAll(".admin-only").forEach((card) => {
      card.style.display = "none";
    });
  }
});

function goTo(page) {
  window.location.href = page;
}

function logout() {
  localStorage.removeItem("userLogin");
  alert("Kamu telah logout.");
  window.location.href = "login.html";
}
