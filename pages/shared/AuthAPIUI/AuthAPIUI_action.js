// >>> wireAuthSignals
function wireAuthSignals(ctx) { return (
function wireAuthSignals(ctx) { return (
(ctx) => {
  ctx.declareSignal('LOGIN_REQUEST', { email: 'string', password: 'string' }, 'login request to authApi POST /api/auth');
  ctx.declareSignal('REGISTER_REQUEST', { email: 'string', password: 'string' }, 'register request to authApi POST /api/auth');

  const validatePayload = (payload) => {
    if (!payload || typeof payload !== 'object') {
      throw new Error('Missing email or password in signal payload');
    }
    if (typeof payload.email !== 'string' || payload.email.trim() === '') {
      throw new Error('Missing or empty email');
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(payload.email)) {
      throw new Error('Invalid email format');
    }
    if (typeof payload.password !== 'string' || payload.password.trim() === '') {
      throw new Error('Missing or empty password');
    }
    const allowedKeys = new Set(['email', 'password']);
    for (const key of Object.keys(payload)) {
      if (!allowedKeys.has(key)) {
        throw new Error('Signal payload contains extra property: ' + key);
      }
    }
    return { email: payload.email, password: payload.password };
  };

  const wireAuthSignal = (signalName) => {
    ctx.on(signalName, null, (payload) => {
      try {
        const cleaned = validatePayload(payload);
        ctx.emit(signalName, cleaned);
      } catch (err) {
        console.error('AuthAPIUI ' + signalName + ' validation failed:', err.message);
      }
    });
  };

  wireAuthSignal('LOGIN_REQUEST');
  wireAuthSignal('REGISTER_REQUEST');
}
)(ctx); }
)(ctx); }
// <<< wireAuthSignals
