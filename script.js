const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const successScreen = document.getElementById('successScreen');
const card = document.querySelector('.card');

let yesScale = 1;
const scaleStep = 0.35;
const maxScale = 4;

// No button runs away on hover (playful!)
noBtn.addEventListener('mouseenter', function () {
  const x = (Math.random() - 0.5) * 120;
  const y = (Math.random() - 0.5) * 80;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
  noBtn.style.transition = 'transform 0.2s ease';
});

// When she clicks "No", make Yes button bigger
noBtn.addEventListener('click', function () {
  yesScale = Math.min(yesScale + scaleStep, maxScale);
  yesBtn.style.transform = `scale(${yesScale})`;
  yesBtn.style.transition = 'transform 0.3s ease';

  // Optional: move No button randomly so it's harder to click again
  const maxMove = 60;
  const x = (Math.random() - 0.5) * 2 * maxMove;
  const y = (Math.random() - 0.5) * 2 * maxMove;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
  noBtn.style.transition = 'transform 0.25s ease';
});

// When she clicks "Yes", show success!
yesBtn.addEventListener('click', function () {
  card.style.animation = 'cardPop 0.4s ease reverse';
  setTimeout(() => {
    card.style.display = 'none';
    successScreen.classList.add('show');
    spawnConfettiHearts();
  }, 300);
});

function spawnConfettiHearts() {
  const hearts = ['❤', '💕', '💗', '💖', '💝'];
  const container = successScreen.querySelector('.success-content');
  for (let i = 0; i < 20; i++) {
    const span = document.createElement('span');
    span.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    span.className = 'confetti-piece';
    span.style.cssText = `
      position: absolute;
      left: ${Math.random() * 100}%;
      top: -20px;
      font-size: ${1 + Math.random() * 1.5}rem;
      animation: fall ${2 + Math.random() * 2}s linear forwards;
      animation-delay: ${Math.random() * 0.5}s;
      pointer-events: none;
    `;
    container.style.position = 'relative';
    container.appendChild(span);
    setTimeout(() => span.remove(), 4000);
  }
}

// Add keyframes for falling hearts (injected style)
const style = document.createElement('style');
style.textContent = `
  @keyframes fall {
    to { transform: translateY(100vh) rotate(720deg); opacity: 0; }
  }
`;
document.head.appendChild(style);
