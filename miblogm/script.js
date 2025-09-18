// Mostrar botón 'Volver arriba' cuando se hace scroll
let btnTop = document.createElement("button");
btnTop.id = "btnTop";
btnTop.innerText = "↑ Arriba";
document.body.appendChild(btnTop);

window.onscroll = function() {
  if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
    btnTop.style.display = "block";
  } else {
    btnTop.style.display = "none";
  }
};

btnTop.onclick = function() {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// Mensaje dinámico en la consola
console.log("Bienvenida/o al blog de Maria Paz Porcelano!");

// Validación de formulario de contacto
document.addEventListener("DOMContentLoaded", function() {
  let form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", function(event) {
      let nombre = document.getElementById("nombre").value.trim();
      let email = document.getElementById("email").value.trim();
      let mensaje = document.getElementById("mensaje").value.trim();

      if (nombre === "" || email === "" || mensaje === "") {
        alert("Por favor, complete todos los campos requeridos.");
        event.preventDefault();
      } else {
        alert("¡Gracias por tu mensaje, " + nombre + "! Nos pondremos en contacto pronto.");
      }
    });
  }
});
