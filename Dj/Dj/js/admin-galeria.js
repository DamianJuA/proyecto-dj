console.log("admin-galeria.js cargado");

const form = document.getElementById("formGaleria");
const mensaje = document.getElementById("mensaje");
const galeriaLista = document.getElementById("galeriaLista");

const API = "http://localhost:3000/api/galeria";
const BASE_UPLOADS = "http://localhost:3000/uploads";

if (!form) {
  console.error("Formulario no encontrado");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  console.log("Submit ejecutado");

  const token = localStorage.getItem("token");

  if (!token) {
    alert("Sesión expirada. Inicia sesión nuevamente.");
    window.location.href = "admin-login.html";
    return;
  }

  const file = document.getElementById("archivo").files[0];

  if (!file) {
    alert("Selecciona un archivo");
    return;
  }

  const formData = new FormData();
  formData.append("titulo", document.getElementById("titulo").value);
  formData.append("descripcion", document.getElementById("descripcion").value);
  formData.append("archivo", file);

  try {
    const response = await fetch(API, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    });

    const data = await response.json();

    console.log("Respuesta del backend:", data);

    if (!response.ok) {
      mensaje.textContent = data.mensaje || data.error || "Error al subir archivo";
      return;
    }

    mensaje.textContent = data.mensaje || "Archivo subido correctamente";

    form.reset();

    // Recargar galería si existe la función
    if (typeof cargarGaleriaPublica === "function") {
      cargarGaleriaPublica();
    }

  } catch (error) {
    console.error("Error:", error);
    mensaje.textContent = "Error de conexión con el servidor";
  }
});