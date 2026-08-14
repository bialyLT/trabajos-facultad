const tareaIngresada = document.getElementById('tarea');
const lista = document.getElementById('list');
const form = document.getElementById('addTarea')

form.addEventListener('submit', (e) => {
  e.preventDefault()
  if (tareaIngresada.value === '') {
    alert('error, no se puede ingresar una tarea en blanco')
  } else {
    const node = document.createTextNode(tareaIngresada.value);
    const item = document.createElement("li");
    console.log(node);
    item.appendChild(node);
    lista.appendChild(item);
  }

})