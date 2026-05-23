// FORMULARIO + CALCULADORA + WHATSAPP


document.addEventListener("DOMContentLoaded", () => {
  // Referencias a elementos
  const form = document.getElementById("eventForm");
  const paqueteEl = document.getElementById("paquete");
  const horasEl = document.getElementById("horas");
  const personasEl = document.getElementById("personas");

  const precioEstimadoEl = document.getElementById("precio-estimado");
  const precioDesgloseEl = document.getElementById("precio-desglose");
  const precioTotalEl = document.getElementById("precio-total");
  const toast = document.getElementById("toast");

  // Si no existe el formulario, no hacemos nada
  if (!form) {
    console.warn("No se encontró el formulario #eventForm");
    return;
  }

  // 
  // CALCULAR PRECIO
  // 
  function calcularPrecio() {
    const paquete = paqueteEl?.value;
    const horas = parseInt(horasEl?.value) || 0;
    const personas = personasEl?.value;

    // Si falta algún dato, ocultar resultado
    if (!paquete || !horas || !personas) {
      if (precioEstimadoEl) {
        precioEstimadoEl.style.display = "none";
      }
      return;
    }

    // Precio base
    const base = paquete === "premium" ? 7500 : 5500;

    // Horas extra (después de 5 horas)
    const extraHrs = horas > 5 ? (horas - 5) * 1200 : 0;

    // Cargo por número de personas
    let extraPersonas = 0;
    let labelPersonas = "10-100 personas";

    if (personas === "100-200") {
      extraPersonas = 3000;
      labelPersonas = "100-200 personas";
    } else if (personas === "200-300") {
      extraPersonas = 5500;
      labelPersonas = "200-300 personas";
    } else if (personas === "300+") {
      extraPersonas = 7500;
      labelPersonas = "300+ personas";
    }

    const total = base + extraHrs + extraPersonas;

    // Desglose
    let desglose = `
      Paquete base (${paquete === "premium" ? "Premium" : "Servicio DJ"}):
      $${base.toLocaleString("es-MX")} MXN<br>
    `;

    if (extraHrs > 0) {
      desglose += `
        Horas extra (${horas - 5} hr):
        $${extraHrs.toLocaleString("es-MX")} MXN<br>
      `;
    }

    if (extraPersonas > 0) {
      desglose += `
        Cargo por ${labelPersonas}:
        $${extraPersonas.toLocaleString("es-MX")} MXN<br>
      `;
    }

    // Mostrar en pantalla
    if (precioDesgloseEl) {
      precioDesgloseEl.innerHTML = desglose;
    }

    if (precioTotalEl) {
      precioTotalEl.innerHTML =
        `Total estimado: $${total.toLocaleString("es-MX")} MXN`;
    }

    if (precioEstimadoEl) {
      precioEstimadoEl.style.display = "block";
    }
  }

  // Eventos para recalcular
  paqueteEl?.addEventListener("change", calcularPrecio);
  horasEl?.addEventListener("change", calcularPrecio);
  personasEl?.addEventListener("change", calcularPrecio);

  // ENVIAR FORMULARIO A WHATSAPP

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Asegurar que el precio esté calculado
    calcularPrecio();

    // Obtener valores
    const nombre = document.getElementById("nombre")?.value.trim() || "";
    const telefono = document.getElementById("telefono")?.value.trim() || "";
    const email = document.getElementById("email")?.value.trim() || "";
    const fecha = document.getElementById("fecha")?.value || "";
    const paquete = paqueteEl?.value || "";
    const horas = horasEl?.value || "";
    const personas = personasEl?.value || "";
    const mensajeExtra =
      document.getElementById("mensaje")?.value.trim() || "";

    // Validación básica
    if (!nombre || !telefono || !email) {
      alert("Por favor completa nombre, teléfono y correo.");
      return;
    }

    // Obtener total
    const totalTexto =
      precioTotalEl?.innerText || "Total no calculado";

    // Número de WhatsApp 
    const numeroWhatsApp = "5537124350";

    // Etiqueta del paquete
    const nombrePaquete =
      paquete === "premium"
        ? "Paquete Premium"
        : "Servicio DJ";

    // Mensaje para WhatsApp
    const mensaje = `
*Nueva Solicitud de Cotización*

 Nombre: ${nombre}
 Teléfono: ${telefono}
 Email: ${email}
 Fecha del evento: ${fecha || "No especificada"}

 Paquete: ${nombrePaquete}
 Horas: ${horas}
 Personas: ${personas}

 ${totalTexto}

 Comentarios:
${mensajeExtra || "Sin comentarios"}

Gracias.
`;

    // Abrir WhatsApp
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");

    // Mostrar toast
    if (toast) {
      toast.classList.add("show");
      setTimeout(() => {
        toast.classList.remove("show");
      }, 3500);
    }
  });
});