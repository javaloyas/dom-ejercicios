
const btn = document.querySelector('.showme');
const h1 = document.querySelector('#pillado');
const ps = document.querySelectorAll('p');
const pokes = document.querySelectorAll('.pokemon');
const tests = document.querySelectorAll('[data-function="testMe"]');

console.log({ btn, h1, ps_len: ps.length, pokes_len: pokes.length, tests_len: tests.length });
console.log('3º testMe:', tests[2]?.textContent.trim());
