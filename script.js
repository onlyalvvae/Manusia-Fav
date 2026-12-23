const petalsLayer = document.getElementById('petals');
const petalCount = window.innerWidth < 600 ? 18 : 30;
for (let i = 0; i < petalCount; i++) {
  const petal = document.createElement('span');
  petal.className = 'petal';
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.animationDuration = `${8 + Math.random() * 12}s`;
  petal.style.animationDelay = `${Math.random() * -18}s`;
  petal.style.setProperty('--drift', `${-90 + Math.random() * 180}px`);
  petal.style.opacity = `${0.25 + Math.random() * 0.55}`;
  petal.style.transform = `scale(${0.55 + Math.random() * 1.1})`;
  petalsLayer.appendChild(petal);
}

const letter = document.getElementById('letter');
document.getElementById('openLetter').addEventListener('click', () => {
  letter.classList.add('visible');
  letter.setAttribute('aria-hidden', 'false');
  setTimeout(() => letter.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
});
document.getElementById('closeLetter').addEventListener('click', () => {
  letter.classList.remove('visible');
  letter.setAttribute('aria-hidden', 'true');
  document.getElementById('top').scrollIntoView({ behavior: 'smooth' });
});
