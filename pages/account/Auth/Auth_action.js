// >>> wireAuth
function wireAuth(ctx) { return (
function wireAuth(ctx) { return (
(ctx) => {
  ctx.declareSignal('LOGIN_REQUEST', { email: 'string', password: 'string' }, 'user login attempt');
  ctx.declareSignal('REGISTER_REQUEST', { email: 'string', password: 'string', name: 'string' }, 'user registration attempt');
  ctx.declareSignal('LOGOUT_REQUEST', {}, 'user logout');
  ctx.declareSignal('PROFILE_UPDATE_REQUEST', { name: 'string', email: 'string' }, 'profile update');
  ctx.declareSignal('AUTH_SUCCESS', { token: 'string', user: 'object' }, 'authentication succeeded');
  ctx.declareSignal('AUTH_ERROR', { message: 'string' }, 'authentication error');

  ctx.on('click', 'login-btn', () => {
    const email = document.getElementById('login-email')?.value || '';
    const password = document.getElementById('login-password')?.value || '';
    if (!email || !password) {
      ctx.emit('AUTH_ERROR', { message: 'Email and password are required' });
      return;
    }
    ctx.emit('LOGIN_REQUEST', { email, password });
  });

  ctx.on('click', 'register-btn', () => {
    const email = document.getElementById('register-email')?.value || '';
    const password = document.getElementById('register-password')?.value || '';
    const name = document.getElementById('register-name')?.value || '';
    if (!email || !password || !name) {
      ctx.emit('AUTH_ERROR', { message: 'Name, email, and password are required' });
      return;
    }
    ctx.emit('REGISTER_REQUEST', { email, name, password });
  });

  ctx.on('click', 'logout-btn', () => ctx.emit('LOGOUT_REQUEST', {}));

  ctx.on('click', 'profile-update-btn', () => {
    const name = document.getElementById('profile-name')?.value || '';
    const email = document.getElementById('profile-email')?.value || '';
    if (!name || !email) {
      ctx.emit('AUTH_ERROR', { message: 'Name and email are required' });
      return;
    }
    ctx.emit('PROFILE_UPDATE_REQUEST', { name, email });
  });

  ctx.on('LOGIN_REQUEST', ({ email, password }) => {
    fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ route_id: 'auth-001', action: 'login', email, password })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) ctx.emit('AUTH_SUCCESS', { token: data.token, user: data.user });
        else ctx.emit('AUTH_ERROR', { message: data.message || 'Login failed' });
      })
      .catch(() => ctx.emit('AUTH_ERROR', { message: 'Network error' }));
  });

  ctx.on('REGISTER_REQUEST', ({ email, name, password }) => {
    fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ route_id: 'auth-001', action: 'register', email, name, password })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) ctx.emit('AUTH_SUCCESS', { token: data.token, user: data.user });
        else ctx.emit('AUTH_ERROR', { message: data.message || 'Registration failed' });
      })
      .catch(() => ctx.emit('AUTH_ERROR', { message: 'Network error' }));
  });

  ctx.on('LOGOUT_REQUEST', () => {
    ctx.emit('AUTH_ERROR', { message: 'Logged out' });
  });

  ctx.on('PROFILE_UPDATE_REQUEST', ({ name, email }) => {
    fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ route_id: 'auth-001', action: 'profile_update', name, email })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) ctx.emit('AUTH_SUCCESS', { token: data.token, user: data.user });
        else ctx.emit('AUTH_ERROR', { message: data.message || 'Profile update failed' });
      })
      .catch(() => ctx.emit('AUTH_ERROR', { message: 'Network error' }));
  });

  ctx.on('AUTH_SUCCESS', ({ token, user }) => {
    ctx.shapeQuery('Auth', 'showProfile');
  });

  ctx.on('AUTH_ERROR', ({ message }) => {
    ctx.shapeQuery('Auth', 'showAuth');
  });
}
)(ctx); }
)(ctx); }
// <<< wireAuth

// >>> initMode
function initMode(ctx) { return (
function initMode(ctx) { return (
(ctx) => {
  ctx.shapeQuery('Auth', 'setMode');
  ctx.shapeQuery('Auth', 'showAuth');
}
)(ctx); }
)(ctx); }
// <<< initMode

// >>> handleAuthResponse
function handleAuthResponse(ctx) { return (
function handleAuthResponse(ctx) { return (
(ctx) => {
  ctx.on('AUTH_SUCCESS', ({ token, user }) => {
    ctx.shapeQuery('Auth', 'showProfile');
  });
  ctx.on('AUTH_ERROR', ({ message }) => {
    ctx.shapeQuery('Auth', 'showAuth');
  });
}
)(ctx); }
)(ctx); }
// <<< handleAuthResponse
