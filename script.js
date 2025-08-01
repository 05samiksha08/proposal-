let noCount = 0;
const noBtn = document.getElementById('no');
const yesBtn = document.getElementById('yes');
const innerText = document.getElementById('inner-text');
const heart = document.querySelector('.heart');
const music = document.getElementById('proposal-music');

const noMessages = [
  "Are you sure? You mean the world to me.",
  "I promise I'll make every day special 🌟",
  "Please… just one more thought? 💔",
  "Acha yes click toh karna"
];

// Handle No button behavior
noBtn.addEventListener('mouseenter', () => {
  noCount++;
  if (noCount <= noMessages.length) {
    innerText.textContent = noMessages[noCount - 1];
  }
  // Swap position with Yes button for playful dodge
  const btns = noBtn.parentNode;
  btns.insertBefore(noBtn, btns.children[Math.random() < 0.5 ? 0 : 1]);

  // Gradually enlarge Yes button to encourage
  yesBtn.style.transform = `scale(${1 + noCount * 0.1})`;

  // After several tries, disable No
  if (noCount > noMessages.length) {
    noBtn.disabled = true;
    noBtn.textContent = "Hmm...";
    noBtn.style.cursor = 'not-allowed';
  }
});

// Handle heart click reveal
function revealMessage(el) {
  el.classList.add('clicked');
  innerText.textContent = "I Love You! 💖";
  createHeartConfetti();
  setTimeout(() => yesBtn.focus(), 500);
}

// Handle Yes button
yesBtn.addEventListener('click', () => {
  createHeartConfetti();
  if (music) music.play();
  yesBtn.textContent = "Forever Starts Now ❤️";
  setTimeout(() => alert("You've made me the happiest person alive!"), 1200);
});

// Confetti setup
function createHeartConfetti() {
  const heartShape = confetti.shapeFromText({ text: '❤️', scalar: 3 });
  confetti({
    particleCount: 150,
    shapes: [heartShape],
    spread: 360,
    startVelocity: 20,
    origin: { x: 0.5, y: 0.3 },
    decay: 0.9
  });
}

// Falling heart animation (optional)
const HEARTS = ["💖", "💗", "💕"];
setInterval(() => {
  const h = document.createElement('div');
  h.className = 'falling-heart';
  h.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
  h.style.left = Math.random() * 100 + 'vw';
  h.style.animationDuration = Math.random() * 3 + 3 + 's';
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 6000);
}, 300);

// Attach reveal to clickable heart
heart.addEventListener('click', () => revealMessage(heart));

