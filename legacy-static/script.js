document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

// Tagline reveal — words transition from muted to full color one at a time on scroll
const tagline = document.querySelector('.tagline-text');
if (tagline) {
  const words = tagline.textContent.trim().split(/\s+/);
  tagline.innerHTML = words.map(w => `<span class="tword">${w}</span>`).join(' ');
  tagline.querySelectorAll('.tword').forEach((w, i) => {
    w.style.transitionDelay = `${i * 45}ms`;
  });
  const taglineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.tword').forEach(w => w.classList.add('active'));
        taglineObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  taglineObserver.observe(tagline);
}
