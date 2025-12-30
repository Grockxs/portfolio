// --- 1. Animation Init ---
AOS.init({
    duration: 1000,
    once: true,
    offset: 50
});

// --- 2. Theme Toggle Logic ---
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('span');
const body = document.body;

// Check Storage
if (localStorage.getItem('theme') === 'light') {
    body.classList.add('light-mode');
    themeIcon.innerText = 'dark_mode';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    
    if (body.classList.contains('light-mode')) {
        themeIcon.innerText = 'dark_mode';
        localStorage.setItem('theme', 'light');
    } else {
        themeIcon.innerText = 'light_mode';
        localStorage.setItem('theme', 'dark');
    }
});

// --- 3. Mobile Menu Logic ---
function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('active');
}

function closeMenu() {
    document.getElementById('navLinks').classList.remove('active');
}

// --- 4. Highlights Carousel Logic ---
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const totalSlides = slides.length;

function showSlide(index) {
    // Wrap around logic
    if (index >= totalSlides) currentSlide = 0;
    else if (index < 0) currentSlide = totalSlides - 1;
    else currentSlide = index;

    // Remove active class from all
    slides.forEach(slide => {
        slide.classList.remove('current-slide');
    });

    // Add active class to current
    slides[currentSlide].classList.add('current-slide');
}

function moveSlide(direction) {
    showSlide(currentSlide + direction);
}

// Optional: Auto-play carousel every 5 seconds
setInterval(() => {
    moveSlide(1);
}, 5000);


// --- 5. Girlfriend Card Photo Switcher Logic ---
const gfImages = [
    "gf1.jpg",
    "gf2.jpg",
    "gf3.jpg"
];

let gfIndex = 0;
const gfImageElement = document.getElementById('gfImage');

function changeGfImage() {
    // Fade out
    gfImageElement.style.opacity = 0;
    
    setTimeout(() => {
        gfIndex = (gfIndex + 1) % gfImages.length;
        gfImageElement.src = gfImages[gfIndex];
        // Fade in
        gfImageElement.style.opacity = 1;
    }, 500); // Wait for fade out
}

// Change every 4 seconds
setInterval(changeGfImage, 4000);