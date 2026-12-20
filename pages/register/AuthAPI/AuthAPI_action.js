// >>> wireLoginRequestToAuthApi
function wireLoginRequestToAuthApi(ctx) { return (
(ctx) => {
  ctx.declareSignal('LOGIN_REQUEST', { email: 'string', password: 'string' }, 'Login request payload');
  ctx.shapeQuery('AuthAPI', 'setMode');
  ctx.shapeQuery('AuthAPI', 'showAuth');
  ctx.shapeQuery('AuthAPI', 'showProfile');
  const btn = document.getElementById('loginBtn');
  if (btn) {
    btn.addEventListener('click', () => {
      const email = document.getElementById('loginEmail')?.value;
      const password = document.getElementById('loginPassword')?.value;
      if (!email || !password) {
        console.error('Missing email or password');
        return;
      }
      ctx.emit('LOGIN_REQUEST', { email, password });
    });
  } else {
    console.warn('loginBtn not found in DOM');
  }
}
)(ctx); }
// <<< wireLoginRequestToAuthApi
