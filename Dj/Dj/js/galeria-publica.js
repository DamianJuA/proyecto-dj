const API = "http://localhost:3000/api/galeria";
const BASE_UPLOADS = "http://localhost:3000/uploads";

console.log("galeria-publica.js cargado");

async function cargarGaleriaPublica() {
  console.log("Ejecutando cargarGaleriaPublica()");

  const contenedor = document.getElementById("galeria-dinamica");

  if (!contenedor) {
    console.error("No se encontró el contenedor");
    return;
  }

  try {
    const token = localStorage.getItem("token");

    if (!token) {
      console.warn("No hay token, redirigiendo o mostrando error");
      contenedor.innerHTML = "<p>Debes iniciar sesión para ver la galería</p>";
      return;
    }

    const response = await fetch(API, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    const items = await response.json();

    console.log("Respuesta API:", items);

    if (!response.ok) {
      console.error("Error API:", items);
      contenedor.innerHTML = "<p>Error al cargar la galería</p>";
      return;
    }

    if (!Array.isArray(items)) {
      console.error("La API no devolvió un arreglo.");
      return;
    }

    if (items.length === 0) {
      contenedor.innerHTML = "<p>La galería está vacía</p>";
      return;
    }

    contenedor.innerHTML = "";

    items.forEach((item) => {
      const card = document.createElement("div");
      card.className = "media-card";

      if (item.tipo.toLowerCase() === "imagen") {
        card.innerHTML = `
          <img src="${BASE_UPLOADS}/${item.archivo}" alt="${item.titulo}">
        `;
      } else {
        card.innerHTML = `
          <video controls>
            <source src="${BASE_UPLOADS}/${item.archivo}">
          </video>
        `;
      }

      contenedor.appendChild(card);
    });

    console.log("Total de tarjetas creadas:",
      document.querySelectorAll(".media-card").length);

  } catch (error) {
    console.error("Error al cargar la galería:", error);
  }
}

document.addEventListener("DOMContentLoaded", cargarGaleriaPublica);