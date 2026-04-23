const palabras = ["javascript", "programa", "ahorcado", "computadora", "codigo"];
let palabraSecreta = palabras[Math.floor(Math.random() * palabras.length)];
let progreso = Array(palabraSecreta.length).fill("_");
let intentosRestantes = 6;

function mostrarJuego() {
  document.getElementById("palabra").textContent = progreso.join(" ");
  document.getElementById("intentos").textContent = `Intentos restantes: ${intentosRestantes}`;
}

function crearBotones() {
  const letrasDiv = document.getElementById("letras");
  letrasDiv.innerHTML = "";
  const abecedario = "abcdefghijklmnopqrstuvwxyz".split("");
  abecedario.forEach(letra => {
    const btn = document.createElement("button");
    btn.textContent = letra;
    btn.onclick = () => probarLetra(letra, btn);
    letrasDiv.appendChild(btn);
  });
}

function probarLetra(letra, btn) {
  btn.disabled = true;
  if (palabraSecreta.includes(letra)) {
    for (let i = 0; i < palabraSecreta.length; i++) {
      if (palabraSecreta[i] === letra) {
        progreso[i] = letra;
      }
    }
  } else {
    intentosRestantes--;
  }
  mostrarJuego();
  verificarFin();
}

function verificarFin() {
  if (!progreso.includes("_")) {
    alert("¡Ganaste! La palabra era: " + palabraSecreta);
    reiniciarJuego();
  } else if (intentosRestantes <= 0) {
    alert("Perdiste 😢 La palabra era: " + palabraSecreta);
    reiniciarJuego();
  }
}

function reiniciarJuego() {
  palabraSecreta = palabras[Math.floor(Math.random() * palabras.length)];
  progreso = Array(palabraSecreta.length).fill("_");
  intentosRestantes = 6;
  mostrarJuego();
  crearBotones();
}

// Inicializar juego
mostrarJuego();
crearBotones();
