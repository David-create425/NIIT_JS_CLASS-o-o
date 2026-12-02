const countEl = document.querySelector('#count');
const plusBtn = document.querySelector('#plus');
const minusBtn = document.querySelector('#minus');
const resetBtn = document.querySelector('#reset');

let count = 0;

function show() { countEl.textContent = count; }

plusBtn.addEventListener('click', () => {count++; show(); });
minusBtn.addEventListener('click', () => {count--; show(); });
resetBtn.addEventListener('click', () => {count = 0; show(); });