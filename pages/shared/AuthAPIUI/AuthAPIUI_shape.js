// >>> draw
function draw(ctx) { return (
function draw(ctx) {
  const form = ctx.html('form', 'auth-form', { id: 'auth-form', novalidate: true });
  const emailLabel = ctx.html('label', 'email-label', { for: 'email-input' }, 'Email');
  const emailInput = ctx.html('input', 'email-input', { id: 'email-input', type: 'email', placeholder: 'Email', required: true });
  const emailError = ctx.html('span', 'email-error', { class: 'error', id: 'email-error' }, '');
  const passwordLabel = ctx.html('label', 'password-label', { for: 'password-input' }, 'Password');
  const passwordInput = ctx.html('input', 'password-input', { id: 'password-input', type: 'password', placeholder: 'Password', required: true });
  const passwordError = ctx.html('span', 'password-error', { class: 'error', id: 'password-error' }, '');
  const submitBtn = ctx.html('button', 'submit-btn', { id: 'submit-btn', type: 'submit' }, 'Submit');
  form.appendChild(emailLabel);
  form.appendChild(emailInput);
  form.appendChild(emailError);
  form.appendChild(passwordLabel);
  form.appendChild(passwordInput);
  form.appendChild(passwordError);
  form.appendChild(submitBtn);
  ctx.render('register-root');
  ctx.expose('setMode', (mode) => {
    if (mode === 'login') {
      submitBtn.textContent = 'Login';
    } else if (mode === 'register') {
      submitBtn.textContent = 'Register';
    }
  }, 'switch between auth modes');
  ctx.expose('showAuth', () => {
    form.style.display = 'block';
  }, 'show authentication view');
  ctx.expose('showProfile', () => {
    form.style.display = 'none';
  }, 'show user profile view');
}
)(ctx); }
// <<< draw
