const contenedor = document.getElementById("listaPedidos");
const recibo = JSON.parse(localStorage.getItem("recibo")) || [];

if (recibo.length === 0) {
  contenedor.innerHTML = "<p>No tienes pedidos registrados.</p>";
} else {
  let total = 0;
  recibo.forEach(p => {
    total += Number(p.precio);
    contenedor.innerHTML += `
      <div class="pedido">
        <p>${p.nombre} - $${p.precio}</p>
      </div>
    `;
  });

  contenedor.innerHTML += `<h3>Total pagado: $${total}</h3>`;
}
