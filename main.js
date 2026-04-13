// ============================================
// PORTFOLIO MODERNE - JAVASCRIPT
// ============================================

// Navigation scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle : ouverture/fermeture, icône hamburger/croix, fermeture au clic extérieur
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const iconOpen = document.getElementById('mobileMenuIconOpen');
    const iconClose = document.getElementById('mobileMenuIconClose');

    function openMenu() {
        if (!mobileMenu) return;
        mobileMenu.style.display = 'block';
        mobileMenu.classList.add('mobile-menu-visible');
        if (iconOpen) iconOpen.classList.add('d-none');
        if (iconClose) iconClose.classList.remove('d-none');
    }

    function closeMenu() {
        if (!mobileMenu) return;
        mobileMenu.style.display = 'none';
        mobileMenu.classList.remove('mobile-menu-visible');
        if (iconOpen) iconOpen.classList.remove('d-none');
        if (iconClose) iconClose.classList.add('d-none');
    }

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isVisible = mobileMenu.style.display === 'block';
            if (isVisible) closeMenu();
            else openMenu();
        });

        document.addEventListener('click', (e) => {
            if (mobileMenu.style.display === 'block' && !mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                closeMenu();
            }
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => closeMenu());
        });
    }
});

// Active nav link
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link-modern').forEach(link => {
        const linkHref = link.getAttribute('href');
        // Remove active class from all links
        link.classList.remove('active');
        // Add active class to current page
        if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all animated elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .scale-in');
    animatedElements.forEach(el => observer.observe(el));
});

// Contact form : envoi via Formspree (si action défini) ou message de démo
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    const formAction = contactForm.getAttribute('action');
    const isFormspree = formAction && formAction.includes('formspree.io') && !formAction.includes('YOUR_FORM_ID');

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const formAlert = document.getElementById('formAlert');

        const setLoading = (loading) => {
            if (submitBtn) {
                submitBtn.disabled = loading;
                submitBtn.innerHTML = loading ? 'Envoi... <i class="bi bi-hourglass-split"></i>' : 'Envoyer le message <i class="bi bi-send"></i>';
            }
        };

        const showMessage = (success, text) => {
            if (!formAlert) return;
            formAlert.style.display = 'block';
            formAlert.className = success ? 'alert alert-success' : 'alert alert-danger';
            formAlert.innerHTML = text;
            setTimeout(() => { formAlert.style.display = 'none'; }, 5000);
        };

        setLoading(true);

        if (isFormspree) {
            try {
                const formData = new FormData(contactForm);
                const res = await fetch(formAction, { method: 'POST', body: formData, headers: { Accept: 'application/json' } });
                const data = await res.json();
                if (data.ok) {
                    contactForm.reset();
                    showMessage(true, '<i class="bi bi-check-circle"></i> Merci — votre message a bien été envoyé.');
                } else {
                    showMessage(false, '<i class="bi bi-exclamation-triangle"></i> Une erreur est survenue. Réessayez ou envoyez un email directement.');
                }
            } catch (err) {
                showMessage(false, '<i class="bi bi-exclamation-triangle"></i> Erreur de connexion. Réessayez plus tard.');
            } finally {
                setLoading(false);
            }
        } else {
            setTimeout(() => {
                contactForm.reset();
                showMessage(true, '<i class="bi bi-check-circle"></i> Merci — votre message a été reçu. (Démo : configurez Formspree pour un envoi réel)');
                setLoading(false);
            }, 800);
        }
    });
});

// Year in footer
document.addEventListener('DOMContentLoaded', () => {
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});

// Smooth scroll for anchor links (only on same page)
// CRITICAL: This ONLY affects links starting with #, NOT links to other HTML pages
document.addEventListener('DOMContentLoaded', () => {
    // Handle anchor links (like #section) - ONLY these
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            // Only intercept if it's a real anchor link (not empty #)
            if (href && href !== '#' && href.startsWith('#') && href.length > 1) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    e.stopPropagation();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    return false;
                }
            }
            // For empty # or other cases, let browser handle it
        }, false);
    });
    
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add particles effect
function createParticles() {
    const particlesContainer = document.querySelector('.particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.width = Math.random() * 5 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Initialize particles
createParticles();

// Add typing effect to hero title (optional)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Bouton retour en haut : affiché après scroll
document.addEventListener('DOMContentLoaded', () => {
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});

