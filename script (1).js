/* ===================================
   ACDB – script.js
   =================================== */

/* ---- Navigation ---- */
function showPage(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Show target
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');
  // Update nav active state
  document.querySelectorAll('.nav-links a[id^="nav-"]').forEach(a => a.classList.remove('active'));
  const navItem = document.getElementById('nav-' + pageId);
  if (navItem) navItem.classList.add('active');
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // Close mobile menu
  document.getElementById('navLinks').classList.remove('open');
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

/* ---- Email validation ---- */
const emailInput = document.getElementById('emailInput');
if (emailInput) {
  emailInput.addEventListener('input', function () {
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.value);
    this.classList.toggle('valid', valid && this.value.length > 0);
    this.classList.toggle('invalid', !valid && this.value.length > 0);
  });
}

/* ---- Adhesion Form ---- */
const adhesionForm = document.getElementById('adhesionForm');
if (adhesionForm) {
  adhesionForm.addEventListener('submit', function (e) {
    e.preventDefault();
    // Basic validation
    const required = this.querySelectorAll('[required]');
    let valid = true;
    required.forEach(el => {
      if (el.type === 'checkbox' && !el.checked) {
        el.closest('.form-checkbox').style.borderColor = 'var(--red)';
        valid = false;
      } else if (el.type !== 'checkbox' && !el.value.trim()) {
        el.style.borderColor = 'var(--red)';
        valid = false;
      } else {
        if (el.type === 'checkbox') el.closest('.form-checkbox').style.borderColor = '';
        else el.style.borderColor = '';
      }
    });
    if (!valid) {
      alert('Veuillez remplir tous les champs obligatoires (marqués d\'un *).');
      return;
    }
    // Show success
    document.getElementById('successMsg').style.display = 'block';
    document.querySelector('.btn-submit').style.display = 'none';
    document.getElementById('successMsg').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

/* ---- Contact Form ---- */
function submitContact(e) {
  e.preventDefault();
  const form = document.getElementById('contactForm');
  const nom = form.querySelector('[name="nom"]').value.trim();
  const email = form.querySelector('[name="email"]').value.trim();
  const message = form.querySelector('[name="message"]').value.trim();
  if (!nom || !email || !message) {
    alert('Veuillez remplir les champs obligatoires.');
    return;
  }
  document.getElementById('contactSuccess').style.display = 'block';
  form.querySelector('button[type="submit"]').style.display = 'none';
}

/* ---- News Filter ---- */
function filterNews(cat, btn) {
  document.querySelectorAll('#newsGrid .news-card').forEach(card => {
    card.style.display = (cat === 'tous' || card.dataset.cat === cat) ? 'block' : 'none';
  });
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

/* ---- Resources Filter ---- */
function filterRes(cat, btn) {
  document.querySelectorAll('#resGrid > div[data-cat]').forEach(item => {
    item.style.display = (cat === 'tous' || item.dataset.cat === cat) ? 'flex' : 'none';
  });
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

/* ---- Smooth input feedback ---- */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('input[required], select[required]').forEach(el => {
    el.addEventListener('change', function () {
      if (this.value.trim()) this.style.borderColor = '';
    });
  });
});
