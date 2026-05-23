const token = localStorage.getItem("token");

// Si no existe token, redirigir al login
if (!token) {
  window.location.href = "admin-login.html";
}

// Verificar token con el backend
fetch("http://localhost:3000/api/admin/verify", {
  method: "GET",
  headers: {
    Authorization: "Bearer " + token
  }
})
  .then((response) => {
    if (!response.ok) {
      localStorage.removeItem("token");
      window.location.href = "admin-login.html";
      throw new Error("Token inválido");
    }

    return response.json();
  })
  .then((data) => {
    console.log("Usuario autenticado:", data.usuario);
  })
  .catch((error) => {
    console.error("Error al verificar token:", error);
    localStorage.removeItem("token");
    window.location.href = "admin-login.html";
  });