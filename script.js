// HAMBURGER MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks   = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("active"));

// SEARCH
const searchInput = document.getElementById("searchInput");
const articles    = document.querySelectorAll(".news-card");
searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();
    articles.forEach(a => a.style.display = a.innerText.toLowerCase().includes(value) ? "block" : "none");
});

// DARK MODE
document.getElementById("darkModeBtn").addEventListener("click", () => document.body.classList.toggle("dark-mode"));

// TRANSLATION
const translateBtn = document.getElementById("translateBtn");
let french = true;
translateBtn.addEventListener("click", () => {
    const t = french
        ? ["Popular Articles","Categories","Latest News","Local News","International News","Miscellaneous News","Personality of the Day","Did you know?","Karma in numbers","Photo gallery"]
        : ["Articles populaires","Catégories","Dernières nouvelles","Actualités Locales","Actualités Internationales","Faits Divers","Personnalité du Jour","Le saviez-vous ?","Le Karma en chiffres","Galerie photos"];
    const ids = ["#articles h2","#categories h2","#latest h2","#local-news h2","#international-news h2","#faits-divers h2","#personnalite h2","#text-transition h2","#counters h2","#images h2"];
    ids.forEach((sel, i) => document.querySelector(sel).innerText = t[i]);
    french = !french;
});

// 1. TEXT TRANSITION ANIMATION
const transitionTexts = [
    "Haïti, berceau de la liberté des Amériques.",
    "L'information, c'est le pouvoir.",
    "Restez informé, restez libre.",
    "Le Karma News Infos — L'info juste, au bon moment.",
    "Plus de 200 ans d'histoire et de résilience."
];
let ttIndex = 0;
const ttEl  = document.getElementById('transition-text');
function showNextText() {
    ttEl.classList.add('hidden');
    setTimeout(() => {
        ttEl.textContent = transitionTexts[ttIndex];
        ttEl.classList.remove('hidden');
        ttIndex = (ttIndex + 1) % transitionTexts.length;
    }, 600);
}
showNextText();
setInterval(showNextText, 3500);

// 3. COUNTER ANIMATION
function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    let current  = 0;
    const step   = Math.ceil(target / 60);
    const interval = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(interval); }
        el.textContent = current + suffix;
    }, 30);
}
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            document.querySelectorAll('.counter-num').forEach(animateCounter);
            counterObserver.disconnect();
        }
    });
}, { threshold: 0.3 });
const counterSection = document.getElementById('counters');
if (counterSection) counterObserver.observe(counterSection);

// 4. IMAGE SLIDER
const slides        = document.querySelectorAll('.slide-img');
const dotsContainer = document.getElementById('sliderDots');
let   currentSlide  = 0;
let   autoSlide;

slides.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => { goToSlide(i); resetAuto(); });
    dotsContainer.appendChild(dot);
});

function goToSlide(n) {
    slides[currentSlide].classList.remove('active');
    dotsContainer.children[currentSlide].classList.remove('active');
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dotsContainer.children[currentSlide].classList.add('active');
}
function resetAuto() {
    clearInterval(autoSlide);
    autoSlide = setInterval(() => goToSlide(currentSlide + 1), 4000);
}

document.getElementById('prevBtn').addEventListener('click', () => { goToSlide(currentSlide - 1); resetAuto(); });
document.getElementById('nextBtn').addEventListener('click', () => { goToSlide(currentSlide + 1); resetAuto(); });

if (slides.length > 0) slides[0].classList.add('active');
autoSlide = setInterval(() => goToSlide(currentSlide + 1), 4000);