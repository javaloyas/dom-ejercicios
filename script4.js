console.log('Ejercicio 4 cargado');

/* 1.1 CLICK en el botón: muestra info del evento */
const btn = document.getElementById('btnToClick');
btn?.addEventListener('click', (ev) => {
  console.log('CLICK en botón', {
    type: ev.type,
    tag: ev.target.tagName,
    id: ev.target.id,
    client: { x: ev.clientX, y: ev.clientY }, // coords en la ventana
    timeStamp: Math.round(ev.timeStamp) + 'ms'
  });
});

/* 1.2 FOCUS: cuando el input recibe foco, loguea su valor actual */
const inputFocus = document.querySelector('input.focus');
inputFocus?.addEventListener('focus', (ev) => {
  console.log('FOCUS value:', ev.target.value);
});

/* 1.3 INPUT: cada vez que escribes/pegas/borra, loguea el valor */
const inputValue = document.querySelector('input.value');
inputValue?.addEventListener('input', (ev) => {
  console.log('INPUT value:', ev.target.value);
});

/* (Opcional) también escuchar click en el input .click */
document.querySelector('input.click')?.addEventListener('click', (ev) => {
  console.log('CLICK en input .click', ev);
});
