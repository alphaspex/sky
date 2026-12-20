// >>> wire
function wire(ctx) { return (
(ctx) => {
  ctx.endpoint('authApi', '/api/auth', {email: 'string', password: 'string'}, 'auth-001');
  ctx.route('LOGIN_REQUEST', 'authApi');
  ctx.route('REGISTER_REQUEST', 'authApi');
  ctx.validate('authApi', {email: 'string', password: 'string'});
}
)(ctx); }
// <<< wire
