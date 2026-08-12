/* =========================================================
   SABRINA GALAXY — script
   1. Le ciel étoilé animé (canvas)
   2. L'apparition des blocs au scroll
   ========================================================= */

/* ---------- 1. CIEL ÉTOILÉ ---------- */
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');

let width, height, stars;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function resizeCanvas(){
  width  = canvas.width  = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

function createStars(){
  stars = [];
  // densité : environ une étoile pour 6000 pixels d'écran
  const count = Math.floor((width * height) / 6000);
  for (let i = 0; i < count; i++){
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.3 + 0.3,
      phase: Math.random() * Math.PI * 2,   // décalage du scintillement
      speed: Math.random() * 0.02 + 0.004,  // vitesse du scintillement
      depth: Math.random() * 0.4 + 0.1      // pour le léger effet de parallaxe
    });
  }
}

function drawStars(time){
  ctx.clearRect(0, 0, width, height);
  const scroll = window.scrollY;

  for (const s of stars){
    // parallaxe : les étoiles « proches » bougent un peu plus que les lointaines
    let y = (s.y - scroll * s.depth) % height;
    if (y < 0) y += height;

    const twinkle = 0.5 + 0.5 * Math.sin(time * s.speed + s.phase);
    ctx.beginPath();
    ctx.fillStyle = `rgba(255,255,255,${0.2 + 0.65 * twinkle})`;
    ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function loop(time){
  drawStars(time);
  requestAnimationFrame(loop);
}

resizeCanvas();
createStars();

if (reduceMotion){
  drawStars(0);            // une seule image fixe, pas d'animation
} else {
  requestAnimationFrame(loop);
}

window.addEventListener('resize', () => {
  resizeCanvas();
  createStars();
  if (reduceMotion) drawStars(0);
});


/* ---------- 2. APPARITION AU SCROLL ---------- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting){
      entry.target.classList.add('in');
      observer.unobserve(entry.target);   // une fois apparu, on arrête de surveiller
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
