// >>> wire
function wire(ctx) { return (
(ctx) => {
  ctx.endpoint('authApi', '/api/auth', {email: 'string', password: 'string'}, 'auth-001', {method: 'POST'});
  ctx.route('LOGIN_REQUEST', 'authApi');
  ctx.declareFlow('loginFlow', ['LOGIN_REQUEST']);
}
)(ctx); }
// <<< wire
