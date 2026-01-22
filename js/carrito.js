const lista = document.getElementById("listaCarrito");
const totalTexto = document.getElementById("total");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function mostrarCarrito() {
  lista.innerHTML = "";
  let total = 0;

  if (carrito.length === 0) {
    lista.innerHTML = "<p>El carrito está vacío</p>";
    totalTexto.textContent = "";
    return;
  }

  carrito.forEach((p, index) => {
    total += Number(p.precio);

    lista.innerHTML += `
      <div class="carrito-item">
        <img src="${p.imagen}" class="carrito-img">

        <div>
          <h3>${p.nombre}</h3>
          <p>${p.descripcion || ""}</p>
          <p><strong>$${p.precio}</strong></p>
        </div>

        <button onclick="eliminar(${index})">Eliminar</button>
      </div>
    `;
  });

  totalTexto.textContent = "Total: $" + total;
}

function eliminar(index) {
  carrito.splice(index, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

function finalizarCompra() {
  const sesion = localStorage.getItem("sesion");

  if (!sesion) {
    localStorage.setItem(
      "mensaje",
      "Debes iniciar sesión para finalizar la compra."
    );
    window.location.href = "login.html";
    return;
  }

  if (carrito.length === 0) {
    alert("El carrito está vacío");
    return;
  }

  const opcion = prompt(
    "Selecciona método de pago:\n1 - Tarjeta de crédito\n2 - Tarjeta de débito\n3 - Efectivo"
  );

  let metodoPago = "";

  if (opcion === "1") metodoPago = "Tarjeta de crédito";
  else if (opcion === "2") metodoPago = "Tarjeta de débito";
  else if (opcion === "3") metodoPago = "Efectivo";
  else {
    alert("Método de pago no válido");
    return;
  }

  let total = 0;
  carrito.forEach(p => total += Number(p.precio));

  const ticket = {
    folio: "LC-" + Date.now(),
    fecha: new Date().toLocaleString(),
    numeroCompra: Math.floor(Math.random() * 100000),
    usuario: sesion,
    productos: carrito,
    total: total,
    metodoPago: metodoPago
  };

  localStorage.setItem("ticket", JSON.stringify(ticket));
  localStorage.removeItem("carrito");

  window.location.href = "ticket.html";
}

mostrarCarrito();
