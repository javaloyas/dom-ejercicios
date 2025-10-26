// Array dado
const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

// Evita duplicar al recargar con Live Server
if (!document.querySelector('#albums-list')) {
  // 1) Creo el <ul> en memoria
  const ul = document.createElement('ul');
  ul.id = 'albums-list';

  // 2) Meto todos los <li> en un fragment (rendimiento)
  const frag = document.createDocumentFragment();
  for (const title of albums) {
    const li = document.createElement('li');
    li.textContent = title;        // texto seguro
    frag.appendChild(li);
  }

  // 3) Inserto en el DOM
  ul.appendChild(frag);
  document.body.appendChild(ul);
}
