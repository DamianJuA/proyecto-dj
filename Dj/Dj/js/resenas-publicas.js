console.log("JS RESEÑAS CARGADO");

const API_RESENAS = "http://localhost:3000/api/resenas";

const formResena = document.getElementById("formResena");
const contenedor = document.getElementById("listaResenas");

// CARGAR RESEÑAS

async function cargarResenas() {

  try {

    const res = await fetch(`${API_RESENAS}/publicas`);

    const data = await res.json(); 

    console.log("RESEÑAS:", data);

    contenedor.innerHTML = "";

    data.forEach(r => {

      const div = document.createElement("div");

      div.className = "review-card";

      div.innerHTML = `
        <div class="review-stars">
          ${"★".repeat(r.calificacion)}
        </div>

        <p class="review-text">
          ${r.comentario}
        </p>

        <div class="review-author">
          ${r.nombre}
        </div>

        <div class="review-event">
          ${new Date(r.fecha).toLocaleDateString()}
        </div>
      `;

      contenedor.appendChild(div);

    });

  } catch (err) {

    console.error("ERROR CARGANDO RESEÑAS:", err);

  }
}

// ==========================
// ENVIAR RESEÑA
// ==========================
if (formResena) {

  formResena.addEventListener("submit", async (e) => {

    e.preventDefault();

    const nombre =
      document.getElementById("resena-nombre").value.trim();

    const comentario =
      document.getElementById("resena-comentario").value.trim();

    const calificacion =
      document.getElementById("resena-calificacion").value;

    if (!nombre || !comentario || !calificacion) {

      alert("Todos los campos son obligatorios");

      return;
    }

    try {

      const res = await fetch(API_RESENAS, {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          nombre,
          comentario,
          calificacion
        })

      });

      const data = await res.json();

      if (!res.ok) {

        alert(data.error || "Error al enviar");

        return;
      }

      alert("Reseña enviada correctamente");

      formResena.reset();

      cargarResenas();

    } catch (err) {

      console.error("ERROR FETCH:", err);

      alert("Error de conexión con el servidor");

    }

  });

}

// INIT
document.addEventListener("DOMContentLoaded", cargarResenas);