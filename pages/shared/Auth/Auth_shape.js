// >>> draw
function draw(ctx) { return (
function draw(ctx) {
  const container = ctx.html('div', 'auth-container', { class: 'auth-container' });

  const tabs = ctx.html('div', 'auth-tabs', { class: 'auth-tabs' });
  const tabLogin = ctx.html('button', 'tab-login', { class: 'tab active', 'data-mode': 'login' }, 'Login');
  const tabRegister = ctx.html('button', 'tab-register', { class: 'tab', 'data-mode': 'register' }, 'Register');
  tabs.appendChild(tabLogin);
  tabs.appendChild(tabRegister);

  const form = ctx.html('form', 'auth-form', { class: 'auth-form', novalidate: true });
  const inputEmail = ctx.html('input', 'input-email', { type: 'email', placeholder: 'Email', required: true });
  const inputPassword = ctx.html('input', 'input-password', { type: 'password', placeholder: 'Password', required: true });
  const inputConfirm = ctx.html('input', 'input-confirm', { type: 'password', placeholder: 'Confirm Password', required: true });
  const btnSubmit = ctx.html('button', 'btn-submit', { type: 'submit', class: 'btn-submit' }, 'Submit');
  const toggleText = ctx.html('span', 'toggle-text', {}, 'Switch to Register');

  form.appendChild(inputEmail);
  form.appendChild(inputPassword);
  form.appendChild(inputConfirm);
  form.appendChild(btnSubmit);
  form.appendChild(toggleText);

  const profileSection = ctx.html('div', 'profile-section', { class: 'profile-section', style: 'display:none' });
  const profileName = ctx.html('span', 'profile-name', {}, 'User');
  const profileEmail = ctx.html('span', 'profile-email', {}, 'user@example.com');
  const btnLogout = ctx.html('button', 'btn-logout', { class: 'btn-logout' }, 'Logout');

  profileSection.appendChild(profileName);
  profileSection.appendChild(profileEmail);
  profileSection.appendChild(btnLogout);

  container.appendChild(tabs);
  container.appendChild(form);
  container.appendChild(profileSection);

  ctx.render('account-root');

  ctx.expose('setMode', (mode) => {
    const isLogin = mode === 'login';
    tabLogin.className = isLogin ? 'tab active' : 'tab';
    tabRegister.className = isLogin ? 'tab' : 'tab active';
    inputConfirm.style.display = isLogin ? 'none' : '';
    toggleText.textContent = isLogin ? 'Switch to Register' : 'Switch to Login';
  }, 'switch between login and register modes');

  ctx.expose('showAuth', () => {
    container.style.display = '';
    profileSection.style.display = 'none';
  }, 'show auth form and hide profile');

  ctx.expose('showProfile', (name, email) => {
    container.style.display = 'none';
    profileSection.style.display = '';
    profileName.textContent = name || 'User';
    profileEmail.textContent = email || '';
  }, 'show profile section and hide auth form');
}
)(ctx); }
// <<< draw
