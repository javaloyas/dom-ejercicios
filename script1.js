// 2.1 Escribe texto dentro del <h2 class="fn-insert-here">
const h2Insert = document.querySelector('h2.fn-insert-here');
if (h2Insert) h2Insert.textContent = 'Título insertado desde JS';

// 2.2 Elimina TODOS los nodos con clase .fn-remove-me
document.querySelectorAll('.fn-remove-me').forEach(el => el.remove());

// 2.3 En cada <div class="fn-insert-here">, mete un <p>Voy dentro!</p>
document.querySelectorAll('div.fn-insert-here').forEach(div => {
  const p = document.createElement('p');
  p.textContent = 'Voy dentro!';
  div.appendChild(p);
});

// (opcional) Logs para comprobar
console.log('h2:', h2Insert?.outerHTML);
console.log('Quedan .fn-remove-me:', document.querySelectorAll('.fn-remove-me').length);
console.log('Divs .fn-insert-here rellenados:',
            [...document.querySelectorAll('div.fn-insert-here')].map(d => d.innerHTML));
      console.log(h2?.outerHTML);
