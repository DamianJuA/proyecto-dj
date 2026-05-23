// Abrir / cerrar panel
window.toggleCalendar = function () {
  const panel = document.getElementById("calendarPanel");
  panel.classList.toggle("active");
};

// Generar calendario automáticamente
document.addEventListener("DOMContentLoaded", () => {
  generarCalendario();
});

function generarCalendario() {
  const calendarList = document.getElementById("calendarList");
  if (!calendarList) return;

  // Limpiar contenido por si se vuelve a ejecutar
  calendarList.innerHTML = "";

  const meses = [
    "Enero", "Febrero", "Marzo", "Abril",
    "Mayo", "Junio", "Julio", "Agosto",
    "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];

  // Encabezados de días (Lunes a Domingo)
  const diasSemana = ["L", "M", "M", "J", "V", "S", "D"];

  // Generar años 2026 y 2027
  for (let anio = 2026; anio <= 2027; anio++) {
    const yearDiv = document.createElement("div");
    yearDiv.className = "calendar-year";
    yearDiv.innerHTML = `<h4>${anio}</h4>`;

    meses.forEach((mes, index) => {
      const mesDiv = document.createElement("div");
      mesDiv.className = "calendar-month-block";

      const diasEnMes = new Date(anio, index + 1, 0).getDate();

      // Día de la semana del día 1
      // JS: domingo=0, lunes=1, ..., sábado=6
      const primerDiaSemana = new Date(anio, index, 1).getDay();

      // Ajustar para que la semana empiece en lunes
      const offset = primerDiaSemana === 0 ? 6 : primerDiaSemana - 1;

      let diasHTML = "";

      // Encabezado de días de la semana
      diasSemana.forEach(dia => {
        diasHTML += `<span class="weekday">${dia}</span>`;
      });

      // Espacios vacíos antes del día 1
      for (let i = 0; i < offset; i++) {
        diasHTML += `<span class="day empty"></span>`;
      }

      // Días del mes
      for (let dia = 1; dia <= diasEnMes; dia++) {
        diasHTML += `<span class="day">${dia}</span>`;
      }

      mesDiv.innerHTML = `
        <h5>${mes}</h5>
        <div class="days-grid">
          ${diasHTML}
        </div>
      `;

      yearDiv.appendChild(mesDiv);
    });

    calendarList.appendChild(yearDiv);
  }
}