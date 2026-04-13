// Simple nav toggle
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
navToggle?.addEventListener('click', () => {
    const shown = mobileMenu.style.display === 'block';
    mobileMenu.style.display = shown ? 'none' : 'block';
});

// Filter projects
document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');
        document.querySelectorAll('[data-category]').forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = '';
                setTimeout(()=>card.classList.add('visible'), 20);
            } else {
                card.style.display = 'none';
                card.classList.remove('visible');
            }
        });
    });
});

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Contact form (fake async submit)
const form = document.getElementById('contactForm');
const formAlert = document.getElementById('formAlert');
form?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const submitBtn = form.querySelector('button[type=submit]');
    submitBtn.disabled = true;
        submitBtn.innerText = 'Envoi...';
    setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerText = 'Envoyer le message';
        form.reset();
        formAlert.style.display = 'block';
        formAlert.className = 'alert alert-success';
        formAlert.innerText = 'Merci — votre message a été reçu.';
        setTimeout(()=> formAlert.style.display = 'none', 4000);
    }, 1000);
});

// Year
document.getElementById('year').innerText = new Date().getFullYear();

