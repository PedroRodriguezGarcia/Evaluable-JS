const botonFondo = document.getElementById('cambiarFondo');
botonFondo.addEventListener('click', () => {
  const color = `hsl(${Math.random() * 360}, 70%, 80%)`;
  document.body.style.backgroundColor = color;
});

const mostrarTecla = document.getElementById('teclaPulsada');
document.addEventListener('keydown', (evento) => {
  mostrarTecla.textContent = evento.key;
});

const lista = document.getElementById('listaDinamica');
const botonAgregar = document.getElementById('agregarElemento');
let contador = 1;
botonAgregar.addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = `Elemento ${contador++}`;
  li.addEventListener('click', () => {
    li.remove();
  });
  lista.appendChild(li);
});