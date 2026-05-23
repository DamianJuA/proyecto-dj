
// CARRITO DE COMPRAS

const ANTICIPO = 1500;
const STORAGE_KEY = "carritoCabinasDJ";

let carrito = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// UTILIDADES

function guardarCarrito() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
}

function formatearPrecio(valor) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 0
  }).format(Number(valor) || 0);
}

function mostrarAlerta(mensaje, tipo = "ok") {

  const alerta = document.getElementById("carrito-alerta");

  if (!alerta) return;

  alerta.textContent = mensaje;
  alerta.className = `carrito-alerta ${tipo}`;

  setTimeout(() => {
    alerta.textContent = "";
    alerta.className = "";
  }, 2500);

}

// ABRIR / CERRAR CARRITO

function abrirCarrito() {

  const panel = document.getElementById("carrito-panel");
  const overlay = document.getElementById("carrito-overlay");

  if (panel) panel.classList.add("activo");
  if (overlay) overlay.classList.add("activo");

}

function cerrarCarrito() {

  const panel = document.getElementById("carrito-panel");
  const overlay = document.getElementById("carrito-overlay");

  if (panel) panel.classList.remove("activo");
  if (overlay) overlay.classList.remove("activo");

}

// AGREGAR AL CARRITO

function agregarAlCarrito(nombre, precio) {

  if (!nombre) {
    console.error("Nombre no válido:", nombre);
    return;
  }

  precio = Number(precio);

  if (isNaN(precio)) {
    console.error("Precio inválido:", precio);
    return;
  }

  const existente = carrito.find(item => item.nombre === nombre);

  if (existente) {

    existente.cantidad += 1;

  } else {

    carrito.push({
      nombre: String(nombre),
      precio: precio,
      cantidad: 1
    });

  }

  guardarCarrito();
  renderizarCarrito();
  actualizarBadge();
  abrirCarrito();

  mostrarAlerta(`${nombre} agregado al carrito`);

}

// CAMBIAR CANTIDAD

function cambiarCantidad(index, cambio) {

  if (!carrito[index]) return;

  carrito[index].cantidad += cambio;

  if (carrito[index].cantidad <= 0) {
    carrito.splice(index, 1);
  }

  guardarCarrito();
  renderizarCarrito();
  actualizarBadge();

}

// ELIMINAR

function eliminarDelCarrito(index) {

  if (!carrito[index]) return;

  carrito.splice(index, 1);

  guardarCarrito();
  renderizarCarrito();
  actualizarBadge();

}

// TOTAL

function obtenerTotal() {

  return carrito.reduce((total, item) => {
    return total + (Number(item.precio) * Number(item.cantidad));
  }, 0);

}

// BADG

function actualizarBadge() {

  const badge = document.getElementById("carrito-badge");

  if (!badge) return;

  const totalItems = carrito.reduce((sum, item) => {
    return sum + Number(item.cantidad);
  }, 0);

  badge.textContent = totalItems;

  if (totalItems === 0) {

    badge.style.display = "none";

  } else {

    badge.style.display = "flex";

  }

}

// RENDERIZAR CARRITO

function renderizarCarrito() {

  const itemsContainer = document.getElementById("carrito-items");
  const vacio = document.getElementById("carrito-vacio");
  const totalElement = document.getElementById("carrito-total");
  const btnPagar = document.getElementById("btn-pagar-mp");

  if (!itemsContainer || !vacio || !totalElement || !btnPagar) return;

  // CARRITO VACÍO
  if (carrito.length === 0) {

    itemsContainer.innerHTML = "";
    itemsContainer.style.display = "none";

    vacio.style.display = "block";

    totalElement.textContent = formatearPrecio(0);

    btnPagar.disabled = true;

    return;

  }

  // MOSTRAR ITEMS
  vacio.style.display = "none";
  itemsContainer.style.display = "block";
  itemsContainer.innerHTML = "";

  carrito.forEach((item, index) => {

    const subtotal =
      Number(item.precio) * Number(item.cantidad);

    const div = document.createElement("div");

    div.className = "carrito-item";

    div.innerHTML = `
      <div class="carrito-item-info">
        <h4>${item.nombre}</h4>
        <p>${formatearPrecio(item.precio)} c/u</p>
      </div>

      <div class="carrito-item-actions">
        <button onclick="cambiarCantidad(${index}, -1)">−</button>
        <span>${item.cantidad}</span>
        <button onclick="cambiarCantidad(${index}, 1)">+</button>
      </div>

      <div class="carrito-item-subtotal">
        ${formatearPrecio(subtotal)}
      </div>

      <button
        class="carrito-item-delete"
        onclick="eliminarDelCarrito(${index})"
        title="Eliminar"
      >
        🗑️
      </button>
    `;

    itemsContainer.appendChild(div);

  });

  // TOTAL
  const total = obtenerTotal();

  totalElement.textContent = formatearPrecio(total);

  // HABILITAR PAGO
  btnPagar.disabled = false;

}


// MODAL MERCADO PAGO

function iniciarPagoMercadoPago() {

  if (carrito.length === 0) return;

  const total = obtenerTotal();

  const restante = Math.max(total - ANTICIPO, 0);

  document.getElementById("mp-modal-titulo").textContent =
    carrito.map(item => item.nombre).join(", ");

  document.getElementById("mp-modal-total").textContent =
    formatearPrecio(total);

  document.getElementById("mp-modal-restante").textContent =
    formatearPrecio(restante);

  document.getElementById("mp-modal-anticipo").textContent =
    formatearPrecio(ANTICIPO);

  document.getElementById("mp-modal").classList.add("activo");

}

function cerrarModalMP() {

  const modal = document.getElementById("mp-modal");

  if (modal) {
    modal.classList.remove("activo");
  }

}

// PAGAR CON MERCADO PAGO

async function pagarMercadoPago() {

  try {

    const res = await fetch(
      "http://localhost:3000/api/mercadopago/crear-preferencia",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          carrito: carrito
        })

      }
    );

    const data = await res.json();

console.log("RESPUESTA COMPLETA MP:", data);


if (data.init_point) {

  window.location.href = data.init_point;

} else {

  alert("No se pudo iniciar el pago");

}

  } catch (error) {

    console.error("ERROR MP:", error);

    alert("Error conectando con Mercado Pago");

  }

}// CERRAR CON ESC

document.addEventListener("keydown", function (e) {

  if (e.key === "Escape") {

    cerrarCarrito();
    cerrarModalMP();

  }

});

// INICIALIZAr

document.addEventListener("DOMContentLoaded", function () {

  renderizarCarrito();
  actualizarBadge();

});