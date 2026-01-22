// PROTEGER PANEL (SOLO ADMIN)
if (localStorage.getItem("sesion") !== "admin") {
  alert("Acceso denegado");
  window.location.href = "login.html";
}

// OBTENER PRODUCTOS
function obtenerProductos() {
  return JSON.parse(localStorage.getItem("productos")) || [];
}

// MOSTRAR PRODUCTOS
function mostrarProductos() {
  const contenedor = document.getElementById("listaProductos");
  contenedor.innerHTML = "";

  const productos = obtenerProductos();

  productos.forEach((p, index) => {
    contenedor.innerHTML += `
      <div class="producto">
        <span>${p.nombre} - $${p.precio}</span>
        <button onclick="eliminarProducto(${index})">Eliminar</button>
      </div>
    `;
  });
}

// AGREGAR PRODUCTO
function agregarProducto() {
  const nombre = document.getElementById("nombre").value;
  const precio = document.getElementById("precio").value;
  const imagen = document.getElementById("imagen").value;

  if (!nombre || !precio || !imagen) {
    alert("Completa todos los campos");
    return;
  }

  const productos = obtenerProductos();
  productos.push({ nombre, precio, imagen });

  localStorage.setItem("productos", JSON.stringify(productos));

  document.getElementById("nombre").value = "";
  document.getElementById("precio").value = "";
  document.getElementById("imagen").value = "";

  mostrarProductos();
}

// ELIMINAR PRODUCTO
function eliminarProducto(index) {
  const productos = obtenerProductos();
  productos.splice(index, 1);
  localStorage.setItem("productos", JSON.stringify(productos));
  mostrarProductos();
}

// CARGAR AL INICIO
mostrarProductos();
