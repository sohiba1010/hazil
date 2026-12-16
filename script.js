let timeLeft = 15;
const countdownEl = document.getElementById('countdown');
const hackBox = document.getElementById('hackBox');
const prankBox = document.getElementById('prankBox');
const body = document.getElementById('body');

// 15 soniyalik taymer
const timer = setInterval(() => {
    timeLeft--;
    countdownEl.textContent = timeLeft;

    if (timeLeft <= 0) {
        clearInterval(timer);
        hackBox.style.display = 'none';
        prankBox.style.display = 'block';
        body.classList.remove('danger-bg');
        body.style.backgroundColor = '#ffe6f0';
    }
}, 1000);

// "Olib bermayman" tugmasi qochishi uchun
function moveButton() {
    const noBtn = document.getElementById('noBtn');
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 40);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 40);
    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
}

// "Olib beraman" bosilganda
function accepted() {
    prankBox.innerHTML = `
        <img src="https://giphy.com" alt="Xursandchilik">
        <h2>Mana bu boshqa gap! 🥰</h2>
        <p>Eng zo‘r dugonamsan! Shokoladni kutaman 🍫✨</p>
    `;
}
