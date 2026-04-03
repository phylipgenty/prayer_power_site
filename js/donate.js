// Mobile menu toggle
const toggleBtn = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (toggleBtn && navLinks) {
  toggleBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
    });
  });
}

// Form submission confirmation (does not interfere with Formspree)
const form = document.querySelector('.donate-form');
if (form) {
  form.addEventListener('submit', function() {
    setTimeout(() => {
      alert('Thank you for your donation! God bless you richly.');
    }, 100);
  });
}