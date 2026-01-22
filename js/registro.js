function registrarUsuario() {
  const usuario = document.getElementById("usuario").value.trim();
  const password = document.getElementById("password").value.trim();
  const mensaje = document.getElementById("mensaje");

  if (usuario === "" || password === "") {
    mensaje.textContent = "Completa todos los campos";
    return;
  }

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  // Evitar usuarios repetidos
  const existe = usuarios.find(u => u.usuario === usuario);

  if (existe) {
    mensaje.textContent = "Este usuario ya existe";
    return;
  }

  usuarios.push({
    usuario: usuario,
    password: password
  });

  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  mensaje.style.color = "green";
  mensaje.textContent = "Registro exitoso, ahora inicia sesión";

  setTimeout(() => {
    window.location.href = "login.html";
  }, 1500);
}
