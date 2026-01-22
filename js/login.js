function iniciarSesion() {
  const usuario = document.getElementById("usuario").value;
  const password = document.getElementById("password").value;

  // ADMIN
  if (usuario === "admin" && password === "admin123") {
    localStorage.setItem("sesion", "admin");
    window.location.href = "admin.html";
    return;
  }

  // USUARIO NORMAL
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const existe = usuarios.find(
    u => u.usuario === usuario && u.password === password
  );

  if (existe) {
    localStorage.setItem("sesion", usuario);
    window.location.href = "productos.html";
  } else {
    alert("Usuario o contraseña incorrectos");
  }
}
