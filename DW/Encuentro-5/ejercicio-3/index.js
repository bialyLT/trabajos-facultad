let campo1 = document.getElementById("nombre").value;
let campo2 = document.getElementById("email").value;
let campo3 = document.getElementById("password").value;
let submit = document.getElementById("submit");

function validarFormulario() {

  if (campo1 === '' || campo2 === '' || campo3 === '') {
    alert("Por favor, completa todos los campos.");
    return false;
  }
  return true;
}

submit.addEventListener("click", () => {
  validarFormulario()
})
