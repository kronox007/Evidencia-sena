document.addEventListener("DOMContentLoaded", () => {
  console.log("¡Página cargada correctamente!");
});

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("login-form");
  const mensajeError = document.getElementById("mensaje-error");

  formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const clave = document.getElementById("clave").value;

    const usuarioValido = "jorge garcia";
    const claveValida = "1234";

    if (usuario === usuarioValido && clave === claveValida) 
      {
      window.location.href = "dashboard.html";
    } else {
      mensajeError.style.display = "block";
    }
  });
});