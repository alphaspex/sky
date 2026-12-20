// >>> initAuth
function initAuth(ctx) { return (
(ctx) => {
  ctx.declareSignal('LOGIN_REQUEST', { email: 'string', password: 'string' }, 'login form submit');
  ctx.declareSignal('REGISTER_REQUEST', { email: 'string', password: 'string', name: 'string' }, 'register form submit');
  ctx.declareSignal('LOGOUT_REQUEST', {}, 'logout action');
  ctx.declareSignal('PROFILE_UPDATE_REQUEST', { name: 'string', email: 'string' }, 'profile update');
  ctx.declareSignal('AUTH_SUCCESS', { token: 'string', user: 'object' }, 'authentication succeeded');
  ctx.declareSignal('AUTH_ERROR', { message: 'string' }, 'authentication failed');

  ctx.on('submit', 'login-form', (e) => {
    e.preventDefault();
    const form = e.target;
    ctx.emit('LOGIN_REQUEST', {
      email: form.email.value,
      password: form.password.value
    });
  });

  ctx.on('submit', 'register-form', (e) => {
    e.preventDefault();
    const form = e.target;
    ctx.emit('REGISTER_REQUEST', {
      email: form.email.value,
      password: form.password.value,
      name: form.name.value
    });
  });

  ctx.on('click', 'logout-btn', () => {
    ctx.emit('LOGOUT_REQUEST', {});
  });

  ctx.on('submit', 'profile-form', (e) => {
    e.preventDefault();
    const form = e.target;
    ctx.emit('PROFILE_UPDATE_REQUEST', {
      name: form.name.value,
      email: form.email.value
    });
  });

  ctx.on('AUTH_SUCCESS', null, (payload) => {
    ctx.shapeQuery('AuthAPI', 'showProfile');
  });

  ctx.on('AUTH_ERROR', null, (payload) => {
    console.error('Auth error:', payload.message);
  });

  ctx.shapeQuery('AuthAPI', 'setMode');
  ctx.shapeQuery('AuthAPI', 'showAuth');
}
)(ctx); }
// <<< initAuth

// >>> handleAuthResponse
function handleAuthResponse(ctx) { return (
(ctx, payload) => {
  if (payload.success) {
    ctx.emit('AUTH_SUCCESS', {
      token: payload.token,
      user: payload.user
    });
  } else {
    ctx.emit('AUTH_ERROR', {
      message: payload.message || 'Authentication failed'
    });
  }
}
)(ctx); }
// <<< handleAuthResponse

// >>> toggleAuthView
function toggleAuthView(ctx) { return (
(ctx, showProfile) => {
  if (showProfile) {
    ctx.shapeQuery('AuthAPI', 'showProfile');
  } else {
    ctx.shapeQuery('AuthAPI', 'showAuth');
  }
}
)(ctx); }
// <<< toggleAuthView
