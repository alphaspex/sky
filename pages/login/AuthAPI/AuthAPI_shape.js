// >>> draw
function draw(ctx) { return (
function draw(ctx) {
  const container = ctx.html('div', 'auth-api-container', {
    'data-endpoint': 'authApi',
    'data-route-id': 'auth-001',
    'data-method': 'POST',
    'data-path': '/api/auth',
    'data-schema': JSON.stringify({ email: 'string', password: 'string' }),
    'data-signal': 'LOGIN_REQUEST',
    'data-signals-wired': 'LOGIN_REQUEST->authApi'
  }, '');

  ctx.expose('setMode', (mode) => {
    if (typeof mode !== 'string' || mode.length === 0) {
      throw new Error('setMode requires a non-empty string mode');
    }
    container.setAttribute('data-mode', mode);
  }, 'switches auth mode');

  ctx.expose('showAuth', () => {
    container.setAttribute('data-view', 'auth');
  }, 'shows auth view');

  ctx.expose('showProfile', () => {
    container.setAttribute('data-view', 'profile');
  }, 'shows profile view');

  ctx.render('login-root');
}
)(ctx); }
// <<< draw
