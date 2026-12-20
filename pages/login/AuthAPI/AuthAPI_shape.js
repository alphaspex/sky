// >>> draw
function draw(ctx) { return (
(ctx) => {
  const container = ctx.html('div', 'auth-api-container', { 'data-route-id': 'auth-001', 'data-endpoint': 'POST /api/auth', 'data-schema': JSON.stringify({ email: 'string', password: 'string' }), 'data-signals': JSON.stringify(['AUTH_SUCCESS', 'AUTH_ERROR']) }, '');

  ctx.expose('setMode', (mode) => {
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
