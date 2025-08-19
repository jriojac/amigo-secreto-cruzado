let lista = [];

/* ========== helpers de UI ========== */
function actualizarBotones() {
  const sortearBtn = document.getElementById('btnSortear');
  const reiniciarBtn = document.getElementById('btnReiniciar');
  sortearBtn.disabled = lista.length < 2;   // solo se activa con 2+
  if (lista.length < 2) reiniciarBtn.disabled = true;
}

function bloquearInput() {
  document.getElementById('amigo').disabled = true;
  document.querySelector('.button-add').disabled = true;
}

function desbloquearInput() {
  document.getElementById('amigo').disabled = false;
  document.querySelector('.button-add').disabled = false;
  document.getElementById('amigo').focus();
}

/* ========== lógica principal ========== */
function agregar() {
  const input = document.getElementById('amigo');
  const mensaje = document.getElementById('mensaje');
  const nombre = input.value.trim();
  mensaje.textContent = '';

  if (nombre === '') {
    mensaje.textContent = 'Por favor, ingrese el nombre.';
    input.value = '';
    input.focus();
    return;
  }

  const soloTexto = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+$/;
  if (!soloTexto.test(nombre)) {
    mensaje.textContent = 'Por favor, ingrese solo letras. No se permiten números ni símbolos.';
    input.value = '';
    input.focus();
    return;
  }

  const nombreNormalizado = nombre.toLowerCase();
  const duplicado = lista.some(item => item.toLowerCase() === nombreNormalizado);
  if (duplicado) {
    mensaje.textContent = 'Nombre repetido, ingrese un nuevo nombre.';
    input.value = '';
    input.focus();
    return;
  }

  lista.push(nombre);
  input.value = '';
  input.focus();
  mostrar();
  actualizarBotones();
}

function mostrar() {
  const listaUl = document.getElementById('listaAmigos');
  const contador = document.getElementById('contador');
  listaUl.innerHTML = '';

  lista.forEach((nombre, index) => {
    const item = document.createElement('li');
    item.textContent = `${index + 1}. ${nombre}`;
    listaUl.appendChild(item);
  });

  contador.textContent = `Total de participantes: ${lista.length}`;
}

function sortear() {
  const resultado = document.getElementById('resultado');
  const mensaje = document.getElementById('mensaje');
  resultado.innerHTML = '';
  mensaje.textContent = '';

  if (lista.length < 2) {
    mensaje.textContent = 'Debe haber al menos 2 participantes para sortear.';
    document.getElementById('amigo').focus();
    return;
  }

  let receptores = [...lista];
  const donantes = [...lista];

  // barajar hasta evitar autoasignaciones
  do {
    receptores = [...receptores].sort(() => Math.random() - 0.5);
  } while (receptores.some((n, i) => n === donantes[i]));

  donantes.forEach((d, i) => {
    const li = document.createElement('li');
    li.classList.add('success');
    li.textContent = `🎁 ${d} → ${receptores[i]}`;
    resultado.appendChild(li);
  });

  document.getElementById('btnSortear').disabled = true;
  document.getElementById('btnReiniciar').disabled = false;
  document.getElementById('estadoJuego').textContent = '🔒 Sorteo finalizado, clic en "Iniciar nuevo juego". 🔒';

  bloquearInput();
}

function reiniciarJuego() {
  lista = [];
  document.getElementById('listaAmigos').innerHTML = '';
  document.getElementById('resultado').innerHTML = '';
  document.getElementById('mensaje').textContent = '';
  document.getElementById('contador').textContent = '';
  document.getElementById('estadoJuego').textContent = '';

  document.getElementById('amigo').value = '';
  document.getElementById('btnSortear').disabled = true;
  document.getElementById('btnReiniciar').disabled = true;

  desbloquearInput(); // también hace focus al input
}

/* ========== arranque: Enter + estado inicial ========== */
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('amigo');
  const btnSortear = document.getElementById('btnSortear');
  const btnReiniciar = document.getElementById('btnReiniciar');

  // estado inicial
  btnSortear.disabled = true;
  btnReiniciar.disabled = true;
  input.focus();

  // Enter para agregar
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      agregar();
    }
  });
});
