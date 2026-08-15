export function initContactForm() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  const status = form.querySelector('[data-form-status]');

  const validators = {
    name: (v) => (v.trim().length >= 2 ? '' : 'Please enter your full name.'),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address.'),
    phone: (v) => (/^[0-9+\-\s()]{7,15}$/.test(v.trim()) ? '' : 'Enter a valid phone number.'),
    projectType: (v) => (v ? '' : 'Select a project type.'),
    message: (v) => (v.trim().length >= 10 ? '' : 'Please share a few details about your project.'),
  };

  function showError(field, msg) {
    const el = form.querySelector(`[data-error-for="${field}"]`);
    if (el) el.textContent = msg;
    const input = form.elements[field];
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function validateField(field) {
    const validator = validators[field];
    if (!validator) return true;
    const input = form.elements[field];
    const msg = validator(input.value || '');
    showError(field, msg);
    return !msg;
  }

  Object.keys(validators).forEach((field) => {
    const input = form.elements[field];
    input?.addEventListener('blur', () => validateField(field));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const results = Object.keys(validators).map(validateField);
    const isValid = results.every(Boolean);

    status.classList.remove('is-visible', 'is-success', 'is-error');

    if (!isValid) {
      status.textContent = 'Please correct the highlighted fields and try again.';
      status.classList.add('is-visible', 'is-error');
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    status.textContent = 'Thank you. Your enquiry has been received — our team will get back to you shortly.';
    status.classList.add('is-visible', 'is-success');
    form.reset();
  });
}
