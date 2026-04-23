function jugar(eleccionUsuario) {
  const opciones = ["piedra", "papel", "tijera"];
  const eleccionPC = opciones[Math.floor(Math.random() * 3)];

  let resultado = "";

  if (eleccionUsuario === eleccionPC) {
    resultado = `Empate 🤝 (Tú: ${eleccionUsuario} | PC: ${eleccionPC})`;
  } else if (
    (eleccionUsuario === "piedra" && eleccionPC === "tijera") ||
    (eleccionUsuario === "papel" && eleccionPC === "piedra") ||
    (eleccionUsuario === "tijera" && eleccionPC === "papel")
  ) {
    resultado = `¡Ganaste! 🎉 (Tú: ${eleccionUsuario} | PC: ${eleccionPC})`;
  } else {
    resultado = `Perdiste 😢 (Tú: ${eleccionUsuario} | PC: ${eleccionPC})`;
  }

  document.getElementById("resultado").textContent = resultado;
}
