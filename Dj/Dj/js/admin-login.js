//  loginForm = document.getElementById("loginForm");
//const mensaje = document.getElementById("mensaje");

//loginForm.addEventListener("submit", async function (e) {
 // e.preventDefault();

 // const email = document.getElementById("email").value.trim();
 // const password = document.getElementById("password").value.trim();

//mensaje.textContent = "";
 // mensaje.className = "mensaje";

  //try {
  //  const response = await fetch("http://localhost:3000/api/admin/login", {
//method: "POST",
    //  headers: {
   //     "Content-Type": "application/json"
    //  },
   //   body: JSON.stringify({ email, password })
//});

  //  const data = await response.json();

//if (!response.ok) {
  //    throw new Error(data.mensaje);
  //  }

//localStorage.setItem("token", data.token);

   // mensaje.textContent = "Inicio de sesión exitoso.";
  //  mensaje.classList.add("success");

  //  setTimeout(() => {
  //    window.location.href = "dashboard.html";
 //   }, 1000);

 // } catch (error) {
 //   mensaje.textContent = error.message;
// mensaje.classList.add("error");
 // }
//}); //


const form = document.getElementById("loginForm");

console.log("admin-login.js cargado");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  console.log("Enviando datos:", { email, password });

  try {
    const response = await fetch("http://localhost:3000/api/admin/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    console.log("Status:", response.status);

    const data = await response.json();

    console.log("Respuesta del backend:", data);

    if (!response.ok) {
      alert(data.mensaje || "Error en login");
      return;
    }

    if (!data.token) {
      alert("El backend no devolvió token");
      return;
    }

    localStorage.setItem("token", data.token);

    console.log("Token guardado:", localStorage.getItem("token"));

    alert("Login exitoso");

    window.location.href = "dashboard.html";

  } catch (error) {
    console.error("Error:", error);
    alert("Error de conexión con el servidor");
  }
});