// >>> wireAuth
function wireAuth(ctx) { return (
function wireAuth(ctx) { return (
(ctx) => {
  ctx.declareSignal('LOGIN_REQUEST', { email: 'string', password: 'string' }, 'login request');
  ctx.declareSignal('REGISTER_REQUEST', { email: 'string', password: 'string' }, 'register request');
  ctx.declareSignal('AUTH_SUCCESS', { token: 'string', user: 'object' }, 'auth success');
  ctx.declareSignal('AUTH_ERROR', { message: 'string' }, 'auth error');

  const postAuth = async (payload) => {
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        let err;
        try {
          err = await res.json();
        } catch (_) {
          err = { message: 'Request failed' };
        }
        ctx.emit('AUTH_ERROR', { message: err.message || 'Auth failed' });
        return;
      }
      let data;
      try {
        data = await res.json();
      } catch (_) {
        ctx.emit('AUTH_ERROR', { message: 'Invalid response from server' });
        return;
      }
      if (!data || typeof data.token !== 'string' || typeof data.user !== 'object') {
        ctx.emit('AUTH_ERROR', { message: 'Missing token or user in response' });
        return;
      }
      ctx.emit('AUTH_SUCCESS', { token: data.token, user: data.user });
    } catch (_) {
      ctx.emit('AUTH_ERROR', { message: 'Network failure during auth request' });
    }
  };

  ctx.on('LOGIN_REQUEST', null, (payload) => postAuth(payload));
  ctx.on('REGISTER_REQUEST', null, (payload) => postAuth(payload));
}
)(ctx); }
)(ctx); }
// <<< wireAuth

// >>> setMode
function setMode(ctx) { return (
function setMode(ctx) { return (
(ctx) => {
  // capability: switch between login and register modes
}
)(ctx); }
)(ctx); }
// <<< setMode

// >>> showAuth
function showAuth(ctx) { return (
function showAuth(ctx) { return (
(ctx) => {
  // capability: show authentication form
}
)(ctx); }
)(ctx); }
// <<< showAuth

// >>> showProfile
function showProfile(ctx) { return (
function showProfile(ctx) { return (
(ctx) => {
  // capability: show authenticated profile view
}
)(ctx); }
)(ctx); }
// <<< showProfile
