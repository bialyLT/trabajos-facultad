const boxes = document.getElementById('boxes');
const box1 = document.getElementById('box1');
const box2 = document.getElementById('box2');
const box3 = document.getElementById('box3');
const box4 = document.getElementById('box4');
const box5 = document.getElementById('box5');
const box6 = document.getElementById('box6');
const box7 = document.getElementById('box7');
const box8 = document.getElementById('box8');

boxes.addEventListener('click', (e) => {
  console.log('toque la caja: ', e.target.className);
  e.target.style.background = new 'active'
})