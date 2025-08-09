const form = document.getElementById('signupForm');
const formMessage = document.getElementById('formMessage');

const showError = (name, msg) => {
  const el = document.querySelector(`[data-error-for="${name}"]`);
  if (el) el.textContent = msg || '';
};

const clearErrors = () => {
  document.querySelectorAll('.error').forEach(e => e.textContent = '');
  formMessage.textContent = '';
  formMessage.className = 'form-message';
};

form.addEventListener('reset', () => {
  clearErrors();
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearErrors();

  const data = Object.fromEntries(new FormData(form).entries());
  let hasErr = false;
  if (!data.name || data.name.trim().length < 2) { showError('name', 'Name must be at least 2 chars'); hasErr = true; }
  if (!data.email) { showError('email', 'Email required'); hasErr = true; }
  if (!data.password || data.password.length < 6) { showError('password', 'Password min 6 chars'); hasErr = true; }
  if (data.password !== data.confirmPassword) { showError('confirmPassword', 'Passwords do not match'); hasErr = true; }
  if (hasErr) return;

  try {
    const res = await fetch('/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || 'Signup failed');
    formMessage.textContent = 'Account created successfully!';
    formMessage.classList.add('success');
    form.reset();
  } catch (err) {
    formMessage.textContent = err.message;
    formMessage.classList.add('error');
  }
});
