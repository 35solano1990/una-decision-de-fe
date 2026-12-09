const form = document.querySelector('#decision');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const respuesta = new FormData(form).get('respuesta');
  if (respuesta === 'si') {
    window.location.assign('salmos-proverbios.html');
  } else if (respuesta === 'no') {
    window.location.assign('esperando.html');
  }
});
