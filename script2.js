// 1.1
const countries = ['Japón','Nicaragua','Suiza','Australia','Venezuela'];
if (!document.querySelector('#countries-list')) {
  const ul = document.createElement('ul'); ul.id = 'countries-list';
  countries.forEach(c => { const li = document.createElement('li'); li.textContent = c; ul.appendChild(li); });
  document.body.appendChild(ul);
}

// 1.2
document.querySelector('.fn-remove-me')?.remove();

// 1.3
const cars = ['Mazda 6','Ford fiesta','Audi A4','Toyota corola'];
{
  let container = document.querySelector('[data-function="printHere"]');
  if (!container) { container = document.createElement('div'); container.dataset.function = 'printHere'; document.body.appendChild(container); }
  if (!container.querySelector('ul')) {
    const ul = document.createElement('ul');
    cars.forEach(c => { const li = document.createElement('li'); li.textContent = c; ul.appendChild(li); });
    container.appendChild(ul);
  }
}

// 1.4
const countriesInfo = [
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4' },
  { title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5' },
];
if (!document.querySelector('.cards')) {
  const wrap = document.createElement('section'); wrap.className = 'cards';
  const frag = document.createDocumentFragment();
  countriesInfo.forEach(({title,imgUrl}) => {
    const card = document.createElement('div');
    const h4 = document.createElement('h4'); h4.textContent = title;
    const img = document.createElement('img'); img.src = imgUrl; img.alt = title;
    card.append(h4, img); frag.appendChild(card);
  });
  wrap.appendChild(frag); document.body.appendChild(wrap);
}

(() => {
  const cards = document.querySelector('.cards');
  if (!cards) return;

  // Crea el botón una sola vez
  if (!document.querySelector('#btn-del-last')) {
    const btnLast = document.createElement('button');
    btnLast.id = 'btn-del-last';
    btnLast.type = 'button';
    btnLast.textContent = 'Eliminar última tarjeta';
    // Lo coloco antes del contenedor de tarjetas
    cards.insertAdjacentElement('beforebegin', btnLast);

    const updateDisabled = () => {
    };
    updateDisabled();

    btnLast.addEventListener('click', () => {
      const last = cards.querySelector(':scope > div:last-child');
      last?.remove();
      updateDisabled();
    });
  }
})();

(() => {
  const cards = document.querySelector('.cards');
  if (!cards) return;

  // 1) A cada tarjeta le añado su botón si no lo tiene
  cards.querySelectorAll(':scope > div').forEach(card => {
    if (!card.querySelector('[data-action="remove-card"]')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = 'Eliminar';
      btn.setAttribute('data-action', 'remove-card');
      card.appendChild(btn);
    }
  });

  // 2) Delegación de eventos: un solo listener para todas
  if (!cards.__hasRemoveListener) {
    cards.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action="remove-card"]');
      if (!btn) return;
      const card = btn.closest('.cards > div');
      card?.remove();

      // Actualiza el estado del botón "Eliminar última"
      const btnLast = document.querySelector('#btn-del-last');
      if (btnLast) btnLast.disabled = cards.children.length === 0;
    });
    // Flag para no añadir varios listeners en recargas
    cards.__hasRemoveListener = true;
  }
})();
