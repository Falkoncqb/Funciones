// Script para la página teclado.html
// Variable global que guarda el color seleccionado
window.selectedColor = null;

document.addEventListener('DOMContentLoaded', () => {
  const keyDiv = document.getElementById('key');
  const container = document.getElementById('container');

  const mapColor = {
    a: '#ff66cc', // rosado
    s: '#ff8c00', // naranjo
    d: '#87CEEB', // celeste
    q: '#800080', // morado
    w: '#808080', // gris
    e: '#8B4513'  // café
  };

  function createBox(color) {
    const el = document.createElement('div');
    el.className = 'created-key';
    el.style.background = color;
    container.appendChild(el);
  }

  document.addEventListener('keydown', (ev) => {
    const k = ev.key.toLowerCase();
    if (k === 'a' || k === 's' || k === 'd') {
      window.selectedColor = mapColor[k];
      if (keyDiv) keyDiv.style.background = window.selectedColor;
    } else if (k === 'q' || k === 'w' || k === 'e') {
      const color = mapColor[k];
      window.selectedColor = color;
      createBox(color);
    }
  });
});
