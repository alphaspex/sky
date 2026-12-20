// >>> wire
function wire(ctx) { return (
function wire(ctx) { return (
(ctx) => { ctx.endpoint('authApi', '/api/auth', {email: 'string', password: 'string'}, 'auth-001', {method: 'POST'}); ctx.route('LOGIN_REQUEST', 'authApi'); ctx.route('REGISTER_REQUEST', 'authApi'); ctx.validate('LOGIN_REQUEST', {email: 'string', password: 'string'}); ctx.validate('REGISTER_REQUEST', {email: 'string', password: 'string'}); }
)(ctx); }
)(ctx); }
// <<< wire
