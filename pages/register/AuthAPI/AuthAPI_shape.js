// >>> init
function init(ctx) { return (
function init(ctx) {
  const authApi = {
    endpoint: 'POST /api/auth',
    route_id: 'auth-001',
    url: '/api/auth',
    method: 'POST',
    schema: { email: 'string', password: 'string' }
  };
  const wiredSignal = 'LOGIN_REQUEST';
  ctx.expose('setMode', (mode) => { /* set authentication mode */ }, 'set authentication mode');
  ctx.expose('showAuth', () => { /* show authentication view */ }, 'show authentication view');
  ctx.expose('showProfile', () => { /* show profile view */ }, 'show profile view');
  return { authApi, wiredSignal };
}
)(ctx); }
// <<< init
