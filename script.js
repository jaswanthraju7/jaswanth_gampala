// MATRIX BACKGROUND
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const letters = '';
const fontSize = 16;
const columns = Math.ceil(canvas.width / fontSize);
const drops = Array(columns).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(0,0,0,0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00ff9d';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

const matrixInterval = setInterval(drawMatrix, 50);

// Handle resize
window.addEventListener('resize', () => {
    canvas.height = window.innerHeight;
    canvas.width = window.innerWidth;
});

// TYPING ANIMATION
const text = 'Hi, I\'m GAMPALA JASWANTH RAJU';
let index = 0;
const typingElement = document.getElementById('typing');

function typeText() {
    if (index < text.length) {
        typingElement.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeText, 70);
    }
}

typeText();

// SCROLL REVEAL
const sections = document.querySelectorAll('section');
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

sections.forEach(section => observer.observe(section));

// RESUME DOWNLOAD
const RESUME_FILE = 'assets/JaswanthResume.pdf';

function openResume() {
    try {
        const link = document.createElement('a');
        link.href = RESUME_FILE;
        link.download = 'Gampala_Jaswanth_Resume.pdf';
        link.click();
    } catch (error) {
        console.error('Error opening resume:', error);
        alert('Resume file not found. Please check the file path.');
    }
}

// ENHANCED CURSOR
const cursor = document.querySelector('.cursor');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = (e.pageX - 7.5) + 'px';
    cursor.style.top = (e.pageY - 7.5) + 'px';
});

document.addEventListener('mousedown', () => {
    cursor.style.transform = 'scale(1.5)';
});

document.addEventListener('mouseup', () => {
    cursor.style.transform = 'scale(1)';
});

// Disable cursor on mobile
if (window.innerWidth < 768) {
    cursor.style.display = 'none';
}