
const modal = document.getElementById('modal-registro');
const botonesAbrir = document.querySelectorAll('[data-abrir-modal]');
const botonesCerrar = document.querySelectorAll('[data-cerrar-modal]');
const formulario = modal.querySelector('form');
const mensaje = modal.querySelector('.modal__mensaje');

//  Abrir el pop up al hacer clic en los botones que lo piden
botonesAbrir.forEach(function (boton) {
  boton.addEventListener('click', function () {
    mensaje.textContent = '';
    modal.showModal();
  });
});

// Cerrar con la cruz
botonesCerrar.forEach(function (boton) {
  boton.addEventListener('click', function () {
    modal.close();
  });
});

//  Cerrar al hacer clic en el fondo oscuro
modal.addEventListener('click', function (evento) {
  if (evento.target === modal) {
    modal.close();
  }
});

// Al enviar el formulario
formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();              e
  mensaje.textContent = '¡Gracias! Recibimos tus datos.';
  formulario.reset();                    
  setTimeout(function () {
    modal.close();
  }, 1500);                            
});