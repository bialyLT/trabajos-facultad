const boton = document.getElementById('cambiarEstilo');
const caja = document.getElementById('caja');
let isTrue = true;

boton.addEventListener('click', () => {

  caja.style.backgroundColor = isTrue ? 'red' : 'black';
  caja.style.color = isTrue ? 'black' : 'white';
  isTrue = !isTrue;
})