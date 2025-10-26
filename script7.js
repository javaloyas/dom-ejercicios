// Array dado
const places = ["Gondor", "Mordor", "Rivendel", "La Comarca", "Númenor"];

// 1) Selecciono el contenedor por atributo
const box = document.querySelector('[data-function="printHere"]');
if (!box) {
  console.warn('No existe el div [data-function="printHere"]');
} else {
  // 2) Evito duplicar si recargo
  if (!box.querySelector('ul')) {
    // 3) Creo el <ul> y voy metiendo <li> por cada lugar
    const ul = document.createElement('ul');
    const frag = document.createDocumentFragment();

    for (const place of places) {
      const li = document.createElement('li');
      li.textContent = place;        // texto seguro
      frag.appendChild(li);
    }

    ul.appendChild(frag);
    box.appendChild(ul);             // 4) Inserto en el DOM dentro del div
  }
}
