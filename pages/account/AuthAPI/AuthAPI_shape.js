// >>> init
function init(ctx) { return (
function init(ctx) {
  const authApi = { endpoint: 'POST /api/auth', route_id: 'auth-001', schema: { email: 'string', password: 'string' }, url: '/api/auth' };
  const signals = { AUTH_SUCCESS: { token: 'string', user: 'object' }, AUTH_ERROR: { message: 'string' } };
  const wiredSignals = ['LOGIN_REQUEST'];
  const capabilities = { setMode: (mode) => { /* set auth mode */ }, showAuth: () => { /* show auth UI */ }, showProfile: () => { /* show profile UI */ } };
  ctx.expose('setMode', capabilities.setMode, 'set auth mode');
  ctx.expose('showAuth', capabilities.showAuth, 'show auth UI');
  ctx.expose('showProfile', capabilities.showProfile, 'show profile UI');
}
)(ctx); }
// <<< init
