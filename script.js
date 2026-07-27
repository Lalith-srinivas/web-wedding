// ═══════════════════════════════════════════
//   COUNTDOWN TIMER
// ═══════════════════════════════════════════
const weddingDate = new Date('2026-03-12T08:00:00');

function updateCountdown() {
  const now = new Date();
  const diff = weddingDate - now;

  if (diff <= 0) {
    document.getElementById('days').textContent    = '00';
    document.getElementById('hours').textContent   = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';
    return;
  }

  const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById('days').textContent    = String(days).padStart(2, '0');
  document.getElementById('hours').textContent   = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);


// ═══════════════════════════════════════════
//   SCROLL-IN ANIMATIONS (Intersection Observer)
// ═══════════════════════════════════════════
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
      setTimeout(() => el.classList.add('visible'), delay);
      observer.unobserve(el);
    }
  });
}, observerOptions);

// Observe event cards and info cards
document.querySelectorAll('.event-card, .info-card').forEach(card => {
  observer.observe(card);
});


// ═══════════════════════════════════════════
//   MEENAYA HERO PARALLAX & SKY LANTERNS
// ═══════════════════════════════════════════
let ticking = false;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      if (prefersReducedMotion) {
        ticking = false;
        return;
      }

      const scrollY = window.scrollY || window.pageYOffset;

      // Parallax on temple gopuram image
      const gopuramImg = document.querySelector('.temple-gopuram-img');
      if (gopuramImg) {
        const offset = scrollY * 0.15;
        gopuramImg.style.transform = `translateY(${offset.toFixed(2)}px)`;
      }

      // Parallax on Footer Temple Background
      const footerBg = document.querySelector('.footer-pattern');
      const footerSection = document.querySelector('.footer');
      if (footerBg && footerSection) {
        const rect = footerSection.getBoundingClientRect();
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
          const footerScroll = -rect.top * 0.25;
          footerBg.style.transform = `scale(1.08) translateY(${footerScroll.toFixed(2)}px)`;
        }
      }

      // Pre-wedding Image Parallax
      const preImg = document.querySelector('.prewedding-img');
      const preSection = document.querySelector('.prewedding-section');
      if (preImg && preSection) {
        const rect = preSection.getBoundingClientRect();
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
          const relativeScroll = -rect.top * 0.12;
          preImg.style.transform = `scale(1.05) translateY(${relativeScroll.toFixed(2)}px)`;
        }
      }

      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });


// ═══════════════════════════════════════════
//   HOVER RIPPLE EFFECT ON CARDS
// ═══════════════════════════════════════════
document.querySelectorAll('.event-card, .info-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    card.style.transform = `translateY(-6px) rotateX(${-y}deg) rotateY(${x}deg)`;
    card.style.perspective = '800px';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});


// ═══════════════════════════════════════════
//   STAGGER HERO CHILDREN ANIMATION
// ═══════════════════════════════════════════
window.addEventListener('DOMContentLoaded', () => {
  const heroChildren = document.querySelectorAll('.hero-content > *');
  heroChildren.forEach((child, i) => {
    child.style.opacity = '0';
    child.style.transform = 'translateY(20px)';
    child.style.transition = `opacity 0.7s ease ${i * 0.12}s, transform 0.7s ease ${i * 0.12}s`;
    setTimeout(() => {
      child.style.opacity = '1';
      child.style.transform = 'translateY(0)';
    }, 100);
  });
});


// ═══════════════════════════════════════════
//   MARRIAGE VIDEO MODAL PLAYER
// ═══════════════════════════════════════════
const playVideoBtn = document.getElementById('play-video-btn');
const videoModal = document.getElementById('video-modal');
const closeVideoBtn = document.getElementById('close-video-btn');
const videoModalBackdrop = document.getElementById('video-modal-backdrop');
const marriageVideoPlayer = document.getElementById('marriage-video-player');

function openMarriageVideo() {
  if (!videoModal || !marriageVideoPlayer) return;
  videoModal.classList.add('active');
  videoModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  
  // Play video
  const playPromise = marriageVideoPlayer.play();
  if (playPromise !== undefined) {
    playPromise.catch(error => {
      console.log('Autoplay prevented or interrupted:', error);
    });
  }
}

function closeMarriageVideo() {
  if (!videoModal || !marriageVideoPlayer) return;
  videoModal.classList.remove('active');
  videoModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  
  // Pause video and reset time
  marriageVideoPlayer.pause();
  marriageVideoPlayer.currentTime = 0;
}

if (playVideoBtn) {
  playVideoBtn.addEventListener('click', openMarriageVideo);
}

if (closeVideoBtn) {
  closeVideoBtn.addEventListener('click', closeMarriageVideo);
}

if (videoModalBackdrop) {
  videoModalBackdrop.addEventListener('click', closeMarriageVideo);
}

// Close on Escape key press
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && videoModal && videoModal.classList.contains('active')) {
    closeMarriageVideo();
  }
});

