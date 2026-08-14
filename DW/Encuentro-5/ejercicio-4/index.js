const imagenElegida = document.getElementById('imagen');
const adelante = document.getElementById('adelante');
const atras = document.getElementById('atras');


const links = [
  {
    ruta: 'https://www.shutterstock.com/image-photo/multiracial-happy-young-people-stacking-600nw-2266592897.jpg',
    title: 'chicos tocandose las manos'
  },
  {
    ruta: 'https://i0.wp.com/voila.ar/wp-content/uploads/2022/09/galeria-portada.jpg?resize=1140%2C760&ssl=1',
    title: 'jardin de una casa'
  },
  {
    ruta: 'https://posadadetollo.es/wp-content/uploads/2020/03/posada-tollo-salon-comun-chimenea-1024x684.jpg',
    title: 'sala de estar'
  }
]

let posicion = 0;



const avanzarImagen = () => {
  if (posicion == (links.length - 1)) {
    posicion = 0;
  } else {
    posicion += 1;
  }
  imagenElegida.src = links[posicion].ruta;
  imagenElegida.alt = links[posicion].title;
}
const retrocederImagen = () => {
  if (posicion == 0) {
    posicion = links.length - 1;
  } else {
    posicion -= 1;
  }
  imagenElegida.src = links[posicion].ruta;
  imagenElegida.alt = links[posicion].title;
}

adelante.addEventListener('click', () => {
  avanzarImagen()
})
atras.addEventListener('click', () => {
  retrocederImagen()
})