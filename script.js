const PRODUCTS = [
  {
    id: 1,
    name: 'Diagnostic Imaging Unit',
    badge: 'Diagnostic',
    category: 'diagnostic',
    description: 'High-resolution imaging system for multi-modal diagnostics. Ready for your actual product data, brochure link, and model imagery later.',
    specs: ['HD Resolution', 'DICOM 3.0', 'Wireless', 'Clinical Ready'],
    code: 'IMG-DX-01'
  },
  {
    id: 2,
    name: 'Patient Monitor Pro',
    badge: 'Monitoring',
    category: 'monitoring',
    description: 'Unified bedside monitor with ECG, SpO₂, NIBP, and temperature tracking. Structured for real monitoring system content and specifications.',
    specs: ['12-Lead ECG', 'SpO₂', 'NIBP', '7” Touch'],
    code: 'MON-PT-07'
  },
  {
    id: 3,
    name: 'Infusion Pump System',
    badge: 'Therapeutic',
    category: 'therapeutic',
    description: 'Precision volumetric infusion support with smart alerts, battery backup, and clean placeholder architecture for future device details.',
    specs: ['Dose Library', 'Smart Alerts', 'Battery Backup', 'Compact'],
    code: 'THR-IV-12'
  },
  {
    id: 4,
    name: 'Surgical Vision Tower',
    badge: 'Surgical',
    category: 'surgical',
    description: 'Integrated surgical imaging and procedure support setup with room-ready architecture and space for your actual system details.',
    specs: ['4K Ready', 'Modular', 'Recording', 'Sterile Workflow'],
    code: 'SUR-VS-22'
  },
  {
    id: 5,
    name: 'Portable Ultrasound Console',
    badge: 'Diagnostic',
    category: 'diagnostic',
    description: 'Portable scanning console for bedside evaluation, fast mobility, and future-ready product replacement with your own content.',
    specs: ['Portable', 'Fast Boot', 'Dual Probe', 'Cloud Export'],
    code: 'IMG-US-04'
  },
  {
    id: 6,
    name: 'ICU Monitoring Hub',
    badge: 'Monitoring',
    category: 'monitoring',
    description: 'Central station for real-time multi-bed patient visibility with alerting and care-team oversight workflows.',
    specs: ['Central View', 'Alert Sync', 'Trend Logs', 'Multi-Bed'],
    code: 'MON-IC-10'
  }
];

const productsGrid = document.getElementById('productsGrid');
const skeletonGrid = document.getElementById('skeletonGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const statNumbers = document.querySelectorAll('.stat-number');
const navToggle = document.getElementById('navToggle');
const mobileNav = document.getElementById('mobileNav');
const modal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');
const modalBadge = document.getElementById('modalBadge');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalSpecs = document.getElementById('modalSpecs');
const modalQuoteLink = document.getElementById('modalQuoteLink');
const inquiryForm = document.getElementById('inquiryForm');
const submitBtn = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');
const formError = document.getElementById('formError');

let activeFilter = 'all';
let lastFocusedButton = null;

function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card glass-card';
  card.dataset.category = product.category;

  card.innerHTML = `
    <div class="product-badge">${product.badge}</div>
    <div class="product-visual" aria-hidden="true">
      <div class="device-mini">
        <div class="device-mini-body"></div>
        <div class="device-mini-screen"></div>
        <div class="device-mini-base"></div>
      </div>
      <span class="product-code">${product.code}</span>
    </div>
    <h3 class="product-name">${product.name}</h3>
    <p class="product-description">${product.description}</p>
    <div class="product-specs">
      ${product.specs.map(spec => `<span>${spec}</span>`).join('')}
    </div>
    <div class="product-footer">
      <span class="product-category">${product.category}</span>
      <button class="product-action" type="button" aria-label="View details for ${product.name}">View Details →</button>
    </div>
  `;

  const actionButton = card.querySelector('.product-action');
  actionButton.addEventListener('click', () => {
    lastFocusedButton = actionButton;
    openModal(product);
  });

  return card;
}

function renderProducts(filter = 'all') {
  activeFilter = filter;
  productsGrid.innerHTML = '';

  const filtered = filter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(product => product.category === filter);

  filtered.forEach(product => productsGrid.appendChild(createProductCard(product)));
}

function setActiveFilter(filter) {
  filterButtons.forEach(button => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
  renderProducts(filter);
}

filterButtons.forEach(button => {
  button.setAttribute('aria-pressed', button.classList.contains('active') ? 'true' : 'false');
  button.addEventListener('click', () => setActiveFilter(button.dataset.filter));
});

function hydrateProducts() {
  window.setTimeout(() => {
    skeletonGrid.classList.add('hidden');
    productsGrid.classList.remove('hidden');
    renderProducts(activeFilter);
  }, 850);
}

function openModal(product) {
  modalBadge.textContent = product.badge;
  modalTitle.textContent = product.name;
  modalDescription.textContent = product.description;
  modalSpecs.innerHTML = product.specs.map(spec => `<span>${spec}</span>`).join('');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  modalClose.focus();
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocusedButton) lastFocusedButton.focus();
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', event => {
  if (event.target === modal) closeModal();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

modalQuoteLink.addEventListener('click', closeModal);

navToggle.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

function animateCounter(element) {
  const target = Number(element.dataset.count || 0);
  const duration = 1400;
  const startTime = performance.now();

  function update(currentTime) {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = String(Math.floor(target * eased));
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = String(target);
    }
  }

  requestAnimationFrame(update);
}

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach(node => {
  if (!node.classList.contains('visible')) revealObserver.observe(node);
});

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      statNumbers.forEach(animateCounter);
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.45 });

const heroStatsSection = document.querySelector('.hero-stats');
if (heroStatsSection) statsObserver.observe(heroStatsSection);

function clearFieldError(field) {
  const group = field.closest('.form-group');
  if (group) group.classList.remove('has-error');
}

function showFieldError(field, message) {
  const group = field.closest('.form-group');
  if (!group) return;
  const errorMessage = group.querySelector('.field-error');
  group.classList.add('has-error');
  if (errorMessage) errorMessage.textContent = message;
}

function validateForm() {
  let isValid = true;
  formSuccess.style.display = 'none';
  formError.style.display = 'none';

  const firstName = inquiryForm.fname;
  const lastName = inquiryForm.lname;
  const email = inquiryForm.email;
  const phone = inquiryForm.phone;
  const org = inquiryForm.org;
  const message = inquiryForm.message;
  const consent = inquiryForm.consent;

  [firstName, lastName, email, phone, org, message].forEach(clearFieldError);

  if (!firstName.value.trim()) {
    isValid = false;
    showFieldError(firstName, 'Please enter your first name.');
  }

  if (!lastName.value.trim()) {
    isValid = false;
    showFieldError(lastName, 'Please enter your last name.');
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(email.value.trim())) {
    isValid = false;
    showFieldError(email, 'Please enter a valid email address.');
  }

  const phoneValue = phone.value.trim();
  if (phoneValue && !/^[+()\-\s\d]{7,}$/.test(phoneValue)) {
    isValid = false;
    showFieldError(phone, 'Please enter a valid phone number.');
  }

  if (!org.value.trim()) {
    isValid = false;
    showFieldError(org, 'Please enter your organisation name.');
  }

  if (!message.value.trim() || message.value.trim().length < 10) {
    isValid = false;
    showFieldError(message, 'Please enter your requirements with a bit more detail.');
  }

  if (!consent.checked) {
    isValid = false;
    formError.textContent = 'Please agree to the consent checkbox before submitting.';
    formError.style.display = 'block';
  }

  return isValid;
}

inquiryForm.addEventListener('submit', event => {
  event.preventDefault();

  if (!validateForm()) {
    if (formError.style.display !== 'block') {
      formError.textContent = 'Please review the highlighted fields and try again.';
      formError.style.display = 'block';
    }
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Submitting...';

  window.setTimeout(() => {
    inquiryForm.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = 'Submit Inquiry';
    formError.style.display = 'none';
    formSuccess.style.display = 'block';
    inquiryForm.querySelectorAll('.form-group').forEach(group => group.classList.remove('has-error'));
  }, 850);
});

inquiryForm.querySelectorAll('input, select, textarea').forEach(field => {
  field.addEventListener('input', () => clearFieldError(field));
  field.addEventListener('change', () => clearFieldError(field));
});

hydrateProducts();
