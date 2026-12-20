// >>> wireLoginRequest
function wireLoginRequest(ctx) { return (
function wireLoginRequest(ctx) {
  ctx.declareSignal('LOGIN_REQUEST', { email: 'string', password: 'string' }, 'Login request signal for POST /api/auth route_id auth-001');
  ctx.on('click', 'AuthAPI', (payload) => {
    if (!payload || typeof payload.email !== 'string' || typeof payload.password !== 'string') {
      console.error('LOGIN_REQUEST payload missing email or password, or not strings');
      return;
    }
    if (payload.email.trim() === '' || payload.password.trim() === '') {
      console.error('LOGIN_REQUEST email or password is empty');
      return;
    }
    ctx.emit('LOGIN_REQUEST', { email: payload.email, password: payload.password });
    ctx.shapeQuery('AuthAPI', 'setMode', 'auth');
    ctx.shapeQuery('AuthAPI', 'showAuth');
    ctx.shapeQuery('AuthAPI', 'showProfile');
  });
}
)(ctx); }
// <<< wireLoginRequest
