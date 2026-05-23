const API = "http://localhost:3000/api/resenas";
const tabla = document.getElementById("tablaResenas");

async function cargarResenasAdmin() {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API}/admin`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const resenas = await response.json();

  tabla.innerHTML = "";

  resenas.forEach((r) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${r.id}</td>
      <td>${r.nombre}</td>
      <td>${r.comentario}</td>
      <td>${r.calificacion}</td>
      <td>${r.estado}</td>
      <td>
        <button onclick="aprobar(${r.id})">Aprobar</button>
        <button onclick="rechazar(${r.id})">Rechazar</button>
        <button onclick="eliminar(${r.id})">Eliminar</button>
      </td>
    `;

    tabla.appendChild(tr);
  });
}

async function aprobar(id) {
  await actualizarEstado(id, "aprobada");
}

async function rechazar(id) {
  await actualizarEstado(id, "rechazada");
}

async function actualizarEstado(id, estado) {
  const token = localStorage.getItem("token");

  await fetch(`${API}/${id}/estado`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ estado })
  });

  cargarResenasAdmin();
}

async function eliminar(id) {
  const token = localStorage.getItem("token");

  await fetch(`${API}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  cargarResenasAdmin();
}

document.addEventListener("DOMContentLoaded", cargarResenasAdmin);