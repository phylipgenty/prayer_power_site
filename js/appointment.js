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

// Donate button alert
const donateBtn = document.getElementById('donateBtn');
if (donateBtn) {
  donateBtn.addEventListener('click', (e) => {
    e.preventDefault();
    alert('🙏 Thank you for your generosity. Donations support global outreach & prayer missions.');
  });
}

// Form submission confirmation (does not interfere with Formspree)
const form = document.querySelector('.appointment-form');
if (form) {
  form.addEventListener('submit', function() {
    setTimeout(() => {
      alert('Appointment request sent! We will contact you shortly.');
    }, 100);
  });
}