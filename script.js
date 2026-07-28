// ═══════════════════════════════════════════
//   COUNTDOWN TIMER (Wedding Date: 02/11/2026 - November 2, 2026)
// ═══════════════════════════════════════════
const weddingDate = new Date('2026-11-02T09:00:00');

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
//   BACKGROUND AUDIO (TABALA & FLUTE)
// ═══════════════════════════════════════════
const bgAudio = document.getElementById('bg-audio');
const musicToggleBtn = document.getElementById('music-toggle-btn');
const audioBannerNotice = document.getElementById('audio-banner-notice');
let wasMusicPlayingBeforeVideo = false;

if (bgAudio) {
  bgAudio.volume = 0.25;

  function hideAudioNotice() {
    if (audioBannerNotice) {
      audioBannerNotice.style.opacity = '0';
      setTimeout(() => { audioBannerNotice.style.display = 'none'; }, 400);
    }
  }

  function showAudioNotice() {
    if (audioBannerNotice && bgAudio.paused) {
      audioBannerNotice.style.display = 'block';
      audioBannerNotice.style.opacity = '1';
    }
  }

  function tryAutoPlay() {
    if (!bgAudio) return;
    bgAudio.volume = 0.25;
    const playPromise = bgAudio.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        if (musicToggleBtn) musicToggleBtn.classList.remove('paused');
        hideAudioNotice();
      }).catch(() => {
        // Autoplay blocked by browser policy -> show notice until user touches screen
        if (musicToggleBtn) musicToggleBtn.classList.add('paused');
        showAudioNotice();
      });
    }
  }

  // Attempt automatic play immediately & on load
  tryAutoPlay();
  window.addEventListener('DOMContentLoaded', tryAutoPlay);
  window.addEventListener('load', tryAutoPlay);

  // User Activation Handler: Plays audio on ANY touch/click/tap anywhere on the screen
  function handleAnyUserGesture(e) {
    if (bgAudio && bgAudio.paused && !videoModal?.classList.contains('active')) {
      bgAudio.volume = 0.25;
      bgAudio.play().then(() => {
        if (musicToggleBtn) musicToggleBtn.classList.remove('paused');
        hideAudioNotice();
      }).catch(err => console.log('Playback error:', err));
    } else if (bgAudio && !bgAudio.paused) {
      hideAudioNotice();
    }
  }

  // Attach gesture listeners directly to window and document
  ['pointerdown', 'touchstart', 'click', 'touchend', 'keydown'].forEach(evtType => {
    window.addEventListener(evtType, handleAnyUserGesture, { capture: true, passive: true });
    document.addEventListener(evtType, handleAnyUserGesture, { capture: true, passive: true });
  });

  // Direct tap on audio notice banner
  if (audioBannerNotice) {
    audioBannerNotice.addEventListener('click', (e) => {
      e.stopPropagation();
      handleAnyUserGesture(e);
    });
  }

  // Toggle button click
  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (bgAudio.paused) {
        handleAnyUserGesture(e);
      } else {
        bgAudio.pause();
        musicToggleBtn.classList.add('paused');
        hideAudioNotice();
      }
    });
  }
}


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
  
  // Pause background audio when video opens
  if (bgAudio && !bgAudio.paused) {
    wasMusicPlayingBeforeVideo = true;
    bgAudio.pause();
    if (musicToggleBtn) musicToggleBtn.classList.add('paused');
  } else {
    wasMusicPlayingBeforeVideo = false;
  }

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

  // Resume background audio if it was playing before video
  if (bgAudio && wasMusicPlayingBeforeVideo) {
    bgAudio.play().then(() => {
      if (musicToggleBtn) musicToggleBtn.classList.remove('paused');
    }).catch(err => console.log('Audio resume error:', err));
  }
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


// ═══════════════════════════════════════════
//   SECTION 6: CONTACT FORM & WHATSAPP LOGIC
// ═══════════════════════════════════════════
const whatsappForm = document.getElementById('whatsapp-contact-form');

if (whatsappForm) {
  whatsappForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const brideInput    = document.getElementById('brideName');
    const groomInput    = document.getElementById('groomName');
    const dateInput     = document.getElementById('weddingDate');
    const phoneInput    = document.getElementById('mobileNumber');
    const locationInput = document.getElementById('weddingLocation');
    const messageInput  = document.getElementById('message');

    const bride    = brideInput ? brideInput.value.trim() : '';
    const groom    = groomInput ? groomInput.value.trim() : '';
    const date     = dateInput ? dateInput.value.trim() : '';
    const phone    = phoneInput ? phoneInput.value.trim() : '';
    const location = locationInput ? locationInput.value.trim() : '';
    const message  = messageInput ? messageInput.value.trim() : '';

    let isValid = true;
    const requiredFields = [
      { el: brideInput, val: bride },
      { el: groomInput, val: groom },
      { el: dateInput, val: date },
      { el: phoneInput, val: phone },
      { el: locationInput, val: location }
    ];

    requiredFields.forEach(item => {
      if (!item.el) return;
      const group = item.el.closest('.floating-group');
      if (!item.val) {
        isValid = false;
        if (group) group.classList.add('has-error');
      } else {
        if (group) group.classList.remove('has-error');
      }
    });

    if (!isValid) return;

    // Construct formatted WhatsApp message
    const formattedMsg = `Hello!\n\nI'm interested in creating a premium wedding invitation website.\n\nBride Name:\n${bride}\n\nGroom Name:\n${groom}\n\nWedding Date:\n${date}\n\nLocation:\n${location}\n\nPhone:\n${phone}\n\nMessage:\n${message || 'N/A'}`;

    const encodedMsg = encodeURIComponent(formattedMsg);
    const whatsappUrl = `https://wa.me/919989831499?text=${encodedMsg}`;

    // Open WhatsApp URL in a new tab
    window.open(whatsappUrl, '_blank');
  });

  // Clear error state on input
  document.querySelectorAll('.floating-input').forEach(input => {
    input.addEventListener('input', () => {
      const group = input.closest('.floating-group');
      if (group && input.value.trim() !== '') {
        group.classList.remove('has-error');
      }
    });
  });
}


// ═══════════════════════════════════════════
//   SCROLL REVEAL OBSERVER (SECTION 6 & FOOTER)
// ═══════════════════════════════════════════
const contactRevealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      contactRevealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.reveal-fade-up, .reveal-slide-left, .reveal-rise, .reveal-fade').forEach(el => {
  contactRevealObserver.observe(el);
});


