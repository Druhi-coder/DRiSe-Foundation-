// Mobile navigation toggle
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Web3Forms contact form submission
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formStatus.className = 'form-status';
    formStatus.textContent = '';

    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      const formData = new FormData(contactForm);
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const result = await response.json();

      if (response.ok && result.success) {
        formStatus.className = 'form-status success';
        formStatus.textContent = 'Thank you! Your message has been sent to DRiSe Foundation.';
        contactForm.reset();
      } else {
        formStatus.className = 'form-status error';
        formStatus.textContent = result.message || 'Something went wrong. Please email us directly at drise.foundation07@gmail.com.';
      }
    } catch (err) {
      formStatus.className = 'form-status error';
      formStatus.textContent = 'Network error. Please email us directly at drise.foundation07@gmail.com.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
}

// Resilient video playback & fallback for all session videos
document.querySelectorAll('.drise-session-video').forEach((vid) => {
  const wrap = vid.closest('.video-wrap');
  const fallback = wrap ? wrap.querySelector('.video-fallback') : null;
  const showFallback = () => {
    if (fallback) fallback.hidden = false;
  };
  vid.addEventListener('error', showFallback);
  const sourceEl = vid.querySelector('source');
  if (sourceEl) sourceEl.addEventListener('error', showFallback);
});
