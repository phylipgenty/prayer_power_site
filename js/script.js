// Helper alert
function showAlert(msg) {
  alert(msg);
}

// Expose for inline onclick in sermon buttons
window.showSermonAlert = function(title) {
  showAlert(`▶️ Playing: ${title}`);
};

document.addEventListener('DOMContentLoaded', () => {
  // Hero button (Watch Live Now)
  document.getElementById('watchLiveNowBtn')?.addEventListener('click', () => 
    showAlert('🌐 LIVE STREAM: Join the worship now! Tune in via our YouTube channel.')
  );

  // Donate button alert (still needed)
  const donate = document.getElementById('donateBtn');
  if (donate) {
    donate.addEventListener('click', (e) => { 
      e.preventDefault(); 
      showAlert('🙏 Thank you for your generosity. Donations support global outreach & prayer missions.'); 
    });
  }

  // Newsletter signup (optional alert – Formspree handles submission)
  const signUpBtn = document.getElementById('signUpNotify');
  if (signUpBtn) {
    signUpBtn.addEventListener('click', () => {
      const emailInput = document.getElementById('notifyEmail');
      const email = emailInput?.value.trim();
      if (email && email.includes('@') && email.includes('.')) {
        showAlert(`✅ Signed up! Daily prayer alerts will be sent to ${email}`);
        emailInput.value = '';
      } else {
        showAlert('⛔ Please enter a valid email address.');
      }
    });
  }

  // Latest Videos with thumbnails
  const videosData = [
    { title: "Powerful Prayer Session", views: "10.2K views", time: "5h ago", thumb: "images/sermon-dominion.jpeg" },
    { title: "Faith-Fueled Revival Night", views: "113K views", time: "2 days ago", thumb: "images/sermon-persistent-prayer.jpeg" },
    { title: "Breakthrough Healing Service", views: "500K views", time: "3 weeks ago", thumb: "images/sermon-september-remember.jpeg" },
    { title: "Morning Devotional Prayer", views: "300K views", time: "3 weeks ago", thumb: "images/prayer.jpg" }
  ];
  const videosGrid = document.getElementById('latestVideosGrid');
  if (videosGrid) {
    videosGrid.innerHTML = videosData.map(v => `
      <div class="video-card glass-card-light">
        <div class="video-thumb">
          <img src="${v.thumb}" alt="${v.title}" class="thumb-img">
        </div>
        <div class="video-info">
          <h4>${v.title}</h4>
          <div class="video-meta"><span>${v.views}</span><span>${v.time}</span></div>
        </div>
      </div>
    `).join('');
  }

  // Testimonies inside double column
  const testimoniesList = [
    { text: "The Birmingham conference shifted my prayer life. I’ll never be the same. Glory to God!", author: "— David K., Edinburgh" },
    { text: "After joining PPN prayers, my business turned around and my family received healing. God is faithful!", author: "— Sarah M., London" },
    { text: "My family found peace and breakthrough through their prayer requests. Highly recommend.", author: "— Lisa, Canada" }
  ];
  const testiContainer = document.getElementById('testimoniesContainer');
  if (testiContainer) {
    testiContainer.innerHTML = testimoniesList.map(t => `
      <div class="testimonial-text">
        “${t.text}”<div class="testimonial-author">${t.author}</div>
      </div>
    `).join('');
  }

  // --- MODAL LOGIC for Join Network & Prayer Request ---
  const socialModal = document.getElementById('socialModal');
  const prayerModal = document.getElementById('prayerModal');
  const closeBtns = document.querySelectorAll('.close-modal');

  function openModal(modal) {
    if (modal) modal.style.display = 'flex';
  }
  function closeModal(modal) {
    if (modal) modal.style.display = 'none';
  }

  // --- CARD CLICK HANDLERS (instead of button listeners) ---
  const joinCard = document.getElementById('joinCard');
  const liveCard = document.getElementById('liveCard');
  const prayerCard = document.getElementById('prayerCard');

  if (joinCard) {
    joinCard.addEventListener('click', () => openModal(socialModal));
  }
  if (liveCard) {
    liveCard.addEventListener('click', () => {
      window.open('https://www.youtube.com/@henryonyirioha_ppn', '_blank');
    });
  }
  if (prayerCard) {
    prayerCard.addEventListener('click', () => openModal(prayerModal));
  }

  // Close modals when clicking X
  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      closeModal(socialModal);
      closeModal(prayerModal);
    });
  });

  // Close modals when clicking outside
  window.addEventListener('click', (e) => {
    if (e.target === socialModal) closeModal(socialModal);
    if (e.target === prayerModal) closeModal(prayerModal);
  });

  // Prayer form submission (optional confirmation)
  const prayerForm = document.getElementById('prayerForm');
  if (prayerForm) {
    prayerForm.addEventListener('submit', (e) => {
      // Formspree submits normally; we add a thank you message
      setTimeout(() => {
        alert('Prayer request submitted. Our team will pray for you.');
        closeModal(prayerModal);
        prayerForm.reset();
      }, 100);
    });
  }

  // --- SLIDESHOW LOGIC ---
  let slideIndex = 0;
  const slides = document.querySelectorAll('.slide');
  
  function showSlides() {
    slides.forEach(slide => slide.classList.remove('active'));
    slideIndex++;
    if (slideIndex > slides.length) slideIndex = 1;
    if (slides[slideIndex - 1]) slides[slideIndex - 1].classList.add('active');
    setTimeout(showSlides, 5000);
  }
  
  if (slides.length > 0) {
    showSlides();
  }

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

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === "#" || targetId === "") return;
      const targetElem = document.querySelector(targetId);
      if (targetElem) {
        e.preventDefault();
        targetElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});