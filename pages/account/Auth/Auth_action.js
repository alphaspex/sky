// >>> wireAuth
function wireAuth(ctx) { return (
(ctx) => {
  ctx.declareSignal('LOGIN_REQUEST', { email: 'string', password: 'string' }, 'user login attempt');
  ctx.declareSignal('REGISTER_REQUEST', { email: 'string', password: 'string', name: 'string' }, 'user registration attempt');
  ctx.declareSignal('LOGOUT_REQUEST', {}, 'user logout');
  ctx.declareSignal('PROFILE_UPDATE_REQUEST', { name: 'string', email: 'string' }, 'profile update');
  ctx.declareSignal('AUTH_SUCCESS', { token: 'string', user: 'object' }, 'authentication succeeded');
  ctx.declareSignal('AUTH_ERROR', { message: 'string' }, 'authentication error');

  ctx.on('click', 'login-btn', () => ctx.emit('LOGIN_REQUEST', { email: '', password: '' }));
  ctx.on('click', 'register-btn', () => ctx.emit('REGISTER_REQUEST', { email: '', password: '', name: '' }));
  ctx.on('click', 'logout-btn', () => ctx.emit('LOGOUT_REQUEST', {}));
  ctx.on('click', 'profile-update-btn', () => ctx.emit('PROFILE_UPDATE_REQUEST', { name: '', email: '' }));

  ctx.on('AUTH_SUCCESS', () => ctx.shapeQuery('Auth', 'showProfile'));
  ctx.on('AUTH_ERROR', () => ctx.shapeQuery('Auth', 'showAuth'));
}
)(ctx); }
// <<< wireAuth

// >>> initMode
function initMode(ctx) { return (
(ctx) => {
  ctx.shapeQuery('Auth', 'setMode');
  ctx.shapeQuery('Auth', 'showAuth');
}
)(ctx); }
// <<< initMode

// >>> handleAuthResponse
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
// <<< handleAuthResponse
