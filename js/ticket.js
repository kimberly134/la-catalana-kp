const contenedor = document.getElementById("ticket");
const ticket = JSON.parse(localStorage.getItem("ticket"));

if (!ticket) {
  contenedor.innerHTML = "<p>No hay ticket disponible</p>";
} else {
  let html = `
    <p><strong>Folio:</strong> ${ticket.folio}</p>
    <p><strong>Fecha:</strong> ${ticket.fecha}</p>
    <p><strong>Método de pago:</strong> ${ticket.metodoPago}</p>
    <h3>Productos</h3>
    <ul>
  `;

  ticket.productos.forEach(p => {
    html += `<li>${p.nombre} - $${p.precio}</li>`;
  });

  html += `
    </ul>
    <h2>Total pagado: $${ticket.total}</h2>
    <p>Gracias por su compra en La Catalana 🍫</p>
  `;

  contenedor.innerHTML = html;
}
