// >>> wireAuth
function wireAuth(ctx) { return (
(ctx) => {
  ctx.declareSignal('LOGIN_REQUEST', { email: 'string', password: 'string' }, 'login request');
  ctx.declareSignal('REGISTER_REQUEST', { email: 'string', password: 'string' }, 'register request');
  ctx.declareSignal('AUTH_SUCCESS', { token: 'string', user: 'object' }, 'auth success');
  ctx.declareSignal('AUTH_ERROR', { message: 'string' }, 'auth error');

  const postAuth = async (payload) => {
    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Request failed' }));
      ctx.emit('AUTH_ERROR', { message: err.message || 'Auth failed' });
      return;
    }
    const data = await res.json();
    ctx.emit('AUTH_SUCCESS', { token: data.token, user: data.user });
  };

  ctx.on('LOGIN_REQUEST', null, (payload) => postAuth(payload));
  ctx.on('REGISTER_REQUEST', null, (payload) => postAuth(payload));
}
)(ctx); }
// <<< wireAuth

// >>> setMode
function setMode(ctx) { return (
(ctx) => {
  // capability: switch between login and register modes
}
)(ctx); }
// <<< setMode

// >>> showAuth
function showAuth(ctx) { return (
(ctx) => {
  // capability: show authentication form
}
)(ctx); }
// <<< showAuth

// >>> showProfile
function showProfile(ctx) { return (
(ctx) => {
  // capability: show authenticated profile view
}
)(ctx); }
// <<< showProfile
