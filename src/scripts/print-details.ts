/** Při tisku rozbalí všechny <details> na stránce a po tisku vrátí původní stav. */
let before: boolean[] = [];
window.addEventListener('beforeprint', () => {
  const all = [...document.querySelectorAll<HTMLDetailsElement>('main details')];
  before = all.map((d) => d.open);
  all.forEach((d) => (d.open = true));
});
window.addEventListener('afterprint', () => {
  document.querySelectorAll<HTMLDetailsElement>('main details').forEach((d, i) => (d.open = before[i] ?? d.open));
});
