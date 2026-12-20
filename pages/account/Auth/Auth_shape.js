// >>> draw
function draw(ctx) { return (
function draw(ctx) {
  const container = ctx.html('div', 'auth-container', { className: 'auth-ui' }, '');

  const tabs = ctx.html('div', 'auth-tabs', { className: 'tabs' }, '');
  const loginTab = ctx.html('button', 'tab-login', { className: 'tab active', 'data-mode': 'login' }, 'Login');
  const registerTab = ctx.html('button', 'tab-register', { className: 'tab', 'data-mode': 'register' }, 'Register');
  tabs.appendChild(loginTab);
  tabs.appendChild(registerTab);
  container.appendChild(tabs);

  const form = ctx.html('div', 'auth-form', { className: 'form' }, '');

  const emailInput = ctx.html('input', 'input-email', { type: 'email', placeholder: 'Email', className: 'input' }, '');
  const passwordInput = ctx.html('input', 'input-password', { type: 'password', placeholder: 'Password', className: 'input' }, '');
  const confirmInput = ctx.html('input', 'input-confirm', { type: 'password', placeholder: 'Confirm Password', className: 'input', style: 'display:none' }, '');
  const submitBtn = ctx.html('button', 'btn-submit', { className: 'btn submit' }, 'Login');
  const toggleText = ctx.html('span', 'toggle-text', { className: 'toggle-text' }, "Don't have an account? Register");

  form.appendChild(emailInput);
  form.appendChild(passwordInput);
  form.appendChild(confirmInput);
  form.appendChild(submitBtn);
  form.appendChild(toggleText);
  container.appendChild(form);

  const profile = ctx.html('div', 'profile-section', { className: 'profile hidden' }, '');
  const profileName = ctx.html('h2', 'profile-name', {}, 'Profile');
  const profileEmail = ctx.html('p', 'profile-email', {}, '');
  const logoutBtn = ctx.html('button', 'btn-logout', { className: 'btn logout' }, 'Logout');
  profile.appendChild(profileName);
  profile.appendChild(profileEmail);
  profile.appendChild(logoutBtn);
  container.appendChild(profile);

  ctx.expose('setMode', (mode) => {
    if (mode === 'login') {
      loginTab.className = 'tab active';
      registerTab.className = 'tab';
      confirmInput.style.display = 'none';
      submitBtn.textContent = 'Login';
      toggleText.textContent = "Don't have an account? Register";
    } else {
      loginTab.className = 'tab';
      registerTab.className = 'tab active';
      confirmInput.style.display = '';
      submitBtn.textContent = 'Register';
      toggleText.textContent = 'Already have an account? Login';
    }
  }, 'switch between login and register modes');

  ctx.expose('showProfile', (email) => {
    container.querySelector('.tabs').style.display = 'none';
    container.querySelector('.form').style.display = 'none';
    profile.className = 'profile';
    profileEmail.textContent = email;
  }, 'show authenticated profile view');

  ctx.expose('showAuth', () => {
    container.querySelector('.tabs').style.display = '';
    container.querySelector('.form').style.display = '';
    profile.className = 'profile hidden';
  }, 'show authentication form');

  ctx.render('account-root');
}
)(ctx); }
// <<< draw
