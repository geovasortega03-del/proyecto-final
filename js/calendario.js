function generarCalendario() {
  const calendario = document.getElementById("calendario");
  calendario.innerHTML = "";

  const fecha = new Date();
  const mes = fecha.getMonth();
  const año = fecha.getFullYear();

  // Primer día del mes
  const primerDia = new Date(año, mes, 1).getDay();
  // Número de días del mes
  const diasMes = new Date(año, mes + 1, 0).getDate();

  // Nombres de días
  const diasSemana = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  diasSemana.forEach(dia => {
    const div = document.createElement("div");
    div.textContent = dia;
    div.style.fontWeight = "bold";
    calendario.appendChild(div);
  });

  // Espacios en blanco antes del primer día
  for (let i = 0; i < primerDia; i++) {
    const div = document.createElement("div");
    calendario.appendChild(div);
  }

  // Días del mes
  for (let d = 1; d <= diasMes; d++) {
    const div = document.createElement("div");
    div.textContent = d;

    // Resaltar el día actual
    if (d === fecha.getDate()) {
      div.classList.add("hoy");
    }

    calendario.appendChild(div);
  }
}

generarCalendario();
