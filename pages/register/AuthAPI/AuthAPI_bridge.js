// >>> wireLoginAuthApi
function wireLoginAuthApi(ctx) { return (
(ctx) => {
  ctx.endpoint('authApi', '/api/auth', { email: 'string', password: 'string' }, 'auth-001');
  ctx.route('LOGIN_REQUEST', 'authApi');
  ctx.validate('authApi', {
    email: { required: true, type: 'email' },
    password: { required: true, minLength: 8, type: 'string' }
  });
}
)(ctx); }
// <<< wireLoginAuthApi
