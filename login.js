function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    showAlert("Harap isi email dan password!", "warning");
    return;
  }

  const user = dataPengguna.find(
    (u) => u.email === email && u.password === password
  );

  if (user) {
    showAlert(`Selamat datang, ${user.nama}!`, "success");
    localStorage.setItem("userLogin", JSON.stringify(user));
    setTimeout(() => (window.location.href = "dashboard.html"), 1200);
  } else {
    showAlert("Email atau password yang anda masukkan salah!", "error");
  }
}

function showModal(type) {
  document.getElementById(`${type}-modal`).style.display = "block";
}

function closeModal(type) {
  document.getElementById(`${type}-modal`).style.display = "none";
}

function showAlert(message, type) {
  const alertBox = document.getElementById("alert");
  alertBox.textContent = message;
  alertBox.className = `alert show ${type}`;
  setTimeout(() => {
    alertBox.className = "alert";
  }, 2500);
}
