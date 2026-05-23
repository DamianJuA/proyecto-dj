document.addEventListener("DOMContentLoaded", () => {

  const token = localStorage.getItem("token");

  if (!token) {
    window.location.replace("admin-login.html");
    return;
  }

  const btn = document.querySelector(".logout-btn");

  if (!btn) {
    console.error("No se encontró el botón logout");
    return;
  }

  btn.addEventListener("click", () => {
    console.log("LOGOUT EJECUTADO");

    localStorage.removeItem("token");

    window.location.href = "admin-login.html";
  });

});