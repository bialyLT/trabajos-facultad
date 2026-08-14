const sumar = document.getElementById('sumar');
let valorNumerico = 0;

sumar.addEventListener('click', () => {
  valorNumerico += 1;
  valor.innerHTML = `Valor: ${valorNumerico}`
})