// Variables globales
const root = document.documentElement;
const menuBtn = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');
const yearEl = document.getElementById('year');

// Configuration de base
if (yearEl) yearEl.textContent = new Date().getFullYear();
menuBtn.addEventListener('click', () => nav.classList.toggle('open'));

// ===== INTEGRATION THREE.JS =====
let scene, camera, renderer, particles;

function initThreeJS() {
  const canvas = document.getElementById('three-canvas');
  if (!canvas) return;

  // Configuration Three.js
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);

  // Création des particules 3D
  const geometry = new THREE.BufferGeometry();
  const particleCount = 1000;
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 10;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  
  const material = new THREE.PointsMaterial({
    color: 0x3b82f6,
    size: 0.02,
    transparent: true,
    opacity: 0.8
  });

  particles = new THREE.Points(geometry, material);
  scene.add(particles);

  camera.position.z = 5;

  // Animation Three.js
  function animate() {
    requestAnimationFrame(animate);
    particles.rotation.x += 0.001;
    particles.rotation.y += 0.002;
    renderer.render(scene, camera);
  }
  animate();

  // Responsive
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// ===== INTEGRATION PARTICLES.JS =====
function initParticlesJS() {
  if (typeof particlesJS !== 'undefined') {
    particlesJS('particles-js', {
      particles: {
        number: { value: 80, density: { enable: true, value_area: 800 } },
        color: { value: '#3b82f6' },
        shape: { type: 'circle' },
        opacity: { value: 0.5, random: false },
        size: { value: 3, random: true },
        line_linked: {
          enable: true,
          distance: 150,
          color: '#3b82f6',
          opacity: 0.4,
          width: 1
        },
        move: {
          enable: true,
          speed: 6,
          direction: 'none',
          random: false,
          straight: false,
          out_mode: 'out',
          bounce: false
        }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'repulse' },
          onclick: { enable: true, mode: 'push' },
          resize: true
        }
      },
      retina_detect: true
    });
  }
}

// ===== INTEGRATION TYPED.JS =====
function initTypedJS() {
  if (typeof Typed !== 'undefined') {
    new Typed('#typed-text', {
      strings: [
        'Développeur passionné par les technologies modernes',
        'Spécialisé en React, Node.js et Three.js',
        'Créateur d\'expériences web interactives',
        'Alliant technique, créativité et innovation'
      ],
      typeSpeed: 50,
      backSpeed: 30,
      loop: true,
      showCursor: true,
      cursorChar: '|'
    });
  }
}

// ===== INTEGRATION AOS (Animate On Scroll) =====
function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 100
    });
  }
}

// ===== GSAP ANIMATIONS =====
function initGSAP() {
  if (window.gsap) {
    gsap.registerPlugin(ScrollTrigger);
    
    // Animation du hero
    gsap.from('.hero-title', { opacity: 0, y: 50, duration: 1, delay: 0.5 });
    gsap.from('.hero-subtitle', { opacity: 0, y: 30, duration: 1, delay: 0.7 });
    gsap.from('.hero-actions', { opacity: 0, y: 30, duration: 1, delay: 0.9 });

    // Animations au scroll
    gsap.utils.toArray('.skill-category').forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: card,
        opacity: 0,
        y: 50,
        duration: 0.8,
        delay: i * 0.1
      });
    });
  }
}

// ===== FONCTIONS UTILITAIRES =====
function bindMailto(email) {
  const mailLink = document.getElementById('mailto-fallback');
  if (mailLink) {
    mailLink.href = `mailto:${email}?subject=Contact%20Portfolio&body=Bonjour%2C%20`;
  }
}

function setCV(url) {
  const links = ['cv-link', 'cv-footer'];
  links.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = url || '#';
  });
}

function setSocials({ linkedin, twitter, behance }) {
  const socials = { linkedin, twitter, behance };
  Object.entries(socials).forEach(([platform, url]) => {
    const el = document.getElementById(platform);
    if (el) el.href = url || '#';
  });
}

// ===== GITHUB API =====
function createProjectCard(project) {
  const card = document.createElement('article');
  card.className = 'apple-project-card';
  card.setAttribute('data-aos', 'fade-up');
  
  card.innerHTML = `
    <h3>${project.name}</h3>
    <p>${project.description || 'Projet sans description.'}</p>
    <div class="tech-badges">
      ${project.language ? `<span class="tech-badge">${project.language}</span>` : ''}
    </div>
    <a href="${project.html_url}" target="_blank" class="apple-link">Voir sur GitHub</a>
  `;
  
  card.style.cssText = `
    background: var(--apple-light-gray);
    border-radius: 18px;
    padding: 40px 30px;
    text-align: center;
    transition: transform 0.3s ease;
    box-shadow: 0 8px 32px rgba(0,0,0,0.1);
  `;
  
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-8px) scale(1.02)';
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'none';
  });
  
  return card;
}

async function loadGithub() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  
  try {
    const response = await fetch('https://api.github.com/users/obraoll/repos?per_page=12&sort=updated');
    const repos = await response.json();
    const filtered = repos.filter(repo => !repo.fork).slice(0, 8);
    
    filtered.forEach(repo => {
      grid.appendChild(createProjectCard(repo));
    });
    
    // Réinitialiser AOS pour les nouveaux éléments
    if (typeof AOS !== 'undefined') {
      AOS.refresh();
    }
  } catch (error) {
    console.error('Erreur lors du chargement des projets GitHub:', error);
    grid.innerHTML = '<p>Impossible de charger les projets GitHub.</p>';
  }
}

// ===== INITIALISATION =====
document.addEventListener('DOMContentLoaded', () => {
  // Initialisation des technologies modernes
  initThreeJS();
  initParticlesJS();
  initTypedJS();
  initAOS();
  initGSAP();
  
  // Chargement des données
  loadGithub();
  
  // Configuration par défaut
  bindMailto('');
  setCV('');
  setSocials({});
  
  // Animation des badges tech
  const techBadges = document.querySelectorAll('.tech-badge');
  techBadges.forEach((badge, i) => {
    badge.style.animationDelay = `${i * 0.1}s`;
  });
});
