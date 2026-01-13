window.onload = () => {
    const fill = document.querySelector('.fill');
    const loader = document.getElementById('loader');
    const container = document.querySelector('.container');
    const typeText = document.getElementById('type-text');
    
    let load = 0;
    const codes = ["> SYSTEM_BOOT", "> CURSED_ENERGY_SYNC", "> DOMAIN_EXPANSION"];
    let codeIndex = 0;

    const interval = setInterval(() => {
        load += 2;
        fill.style.width = load + '%';
        if(load % 30 === 0) {
            typeText.innerText = codes[codeIndex];
            codeIndex++;
        }
        if (load >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                    container.style.display = 'block';
                    window.dispatchEvent(new Event('scroll')); // Trigger scroll animation
                }, 500);
            }, 500);
        }
    }, 50);
};

// Scroll Reveal Effect
window.addEventListener('scroll', () => {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(rev => {
        const windowHeight = window.innerHeight;
        const revealTop = rev.getBoundingClientRect().top;
        if (revealTop < windowHeight - 150) {
            rev.classList.add('active');
        }
    });
});

// Cursor Energy Effect
const canvas = document.getElementById('shadow-garden');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
class Energy {
    constructor(x, y) {
        this.x = x; this.y = y;
        this.size = Math.random() * 5 + 1;
        this.speedX = Math.random() * 3 - 1.5;
        this.speedY = Math.random() * 3 - 1.5;
        this.color = 'rgba(255, 16, 26, 0.8)';
    }
    update() {
        this.x += this.speedX; this.y += this.speedY;
        if (this.size > 0.1) this.size -= 0.1;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill();
    }
}

window.addEventListener('mousemove', (e) => {
    for (let i = 0; i < 2; i++) particles.push(new Energy(e.x, e.y));
});

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
        p.update(); p.draw();
        if (p.size <= 0.1) particles.splice(i, 1);
    });
    requestAnimationFrame(animate);
}
animate();