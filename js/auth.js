// ========================= INICIO DE SESIÓN =========================
function iniciarSesion() {
  const usuario = document.getElementById("usuario").value.trim();
  const password = document.getElementById("password").value.trim();
  const mensaje = document.getElementById("mensaje");

  if (!usuario || !password) {
    mensaje.style.color = "red";
    mensaje.textContent = "Completa todos los campos";
    return;
  }

  // ========================= ADMIN =========================
  if (usuario === "admin" && password === "admin123") {
    localStorage.setItem("sesion", "admin");
    window.location.href = "admin.html";
    return;
  }

  // ========================= USUARIO FIJO =========================
  if (usuario === "naomi" && password === "123") {
    localStorage.setItem("sesion", "naomi");
    window.location.href = "index.html";
    return;
  }

  // ========================= ERROR =========================
  mensaje.style.color = "red";
  mensaje.textContent = "Usuario o contraseña incorrectos";
}

// ========================= CERRAR SESIÓN =========================
function cerrarSesion() {
  localStorage.removeItem("sesion");
  window.location.href = "login.html";
}

// ========================= VERIFICAR SESIÓN EN INDEX.HTML =========================
if (window.location.pathname.includes("index.html")) {
  const sesion = localStorage.getItem("sesion");
  if (!sesion) {
    window.location.href = "login.html";
  } else {
    const p = document.getElementById("usuario");
    if (p) p.innerText = "Usuario activo: " + sesion;
  }
}
