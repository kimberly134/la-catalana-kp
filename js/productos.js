/* =========================
   CARRUSEL DE ADMIN
========================= */

const carrusel = document.getElementById("carrusel-admin");
let productosAdmin = JSON.parse(localStorage.getItem("productos")) || [];
let index = 0;

function mostrarCarrusel() {
  if (productosAdmin.length === 0) {
    carrusel.innerHTML = "<p>No hay productos agregados</p>";
    return;
  }

  carrusel.innerHTML = "";

  productosAdmin.forEach((p) => {
    const div = document.createElement("div");
    div.classList.add("producto");
    div.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}">
      <h3>${p.nombre}</h3>
      <p>${p.descripcion}</p>
      <p><strong>$${p.precio}</strong></p>
      <button onclick="comprar(${productosAdmin.indexOf(p)}, true)">Comprar</button>
    `;
    carrusel.appendChild(div);
  });

  // Transform para mover productos en fila
  const desplazamiento = -index * 240; // ancho producto + margin
  carrusel.style.transform = `translateX(${desplazamiento}px)`;
}

function mover(dir) {
  index += dir;
  if (index < 0) index = 0;
  if (index > productosAdmin.length - 3) index = productosAdmin.length - 3;
  mostrarCarrusel();
}

// Inicializar
mostrarCarrusel();


/* =========================
   PRODUCTOS FIJOS
========================= */

const cards = document.getElementById("cards-fijas");

const productosFijos = [
  { nombre:"Chocolate Amargo", descripcion:"Cacao puro", precio:50, imagen:"img/choco1.png" },
  { nombre:"Chocolate con Leche", descripcion:"Suave y cremoso", precio:45, imagen:"img/choco2.png" },
  { nombre:"Chocolate dubai", descripcion:"Dulce y delicado", precio:48, imagen:"img/choco3.png" },
  { nombre:"Trufas Artesanales", descripcion:"Rellenas de cacao", precio:60, imagen:"img/choco4.png" },
  { nombre:"Chocolate con Almendras", descripcion:"Crujiente", precio:55, imagen:"img/choco6.png" },
  { nombre:"Chocolate Premium", descripcion:"Edición especial", precio:70, imagen:"img/chco7.png" }
];

productosFijos.forEach((p, i) => {
  cards.innerHTML += `
    <div class="producto">
      <img src="${p.imagen}">
      <h3>${p.nombre}</h3>
      <p>${p.descripcion}</p>
      <p><strong>$${p.precio}</strong></p>
      <button onclick="comprar(${i}, false)">Comprar</button>
    </div>
  `;
});

/* =========================
   COMPRAR
========================= */

function comprar(i, esAdmin) {
  if (!localStorage.getItem("sesion")) {
    localStorage.setItem(
      "mensaje",
      "Debes iniciar sesión para comprar productos."
    );
    window.location.href = "login.html";
    return;
  }

  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito.push(esAdmin ? productosAdmin[i] : productosFijos[i]);
  localStorage.setItem("carrito", JSON.stringify(carrito));

  alert("Producto agregado al carrito");
}

mostrarCarrusel();
