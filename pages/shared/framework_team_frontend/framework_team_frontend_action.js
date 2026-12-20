// >>> submitFrameworkTeam
function submitFrameworkTeam(ctx) { return (
function submitFrameworkTeam(ctx) { return (
(ctx) => { ctx.declareSignal('FRAMEWORK_TEAM_SUBMITTED', {action: 'string', order_id: 'string'}, 'framework team submitted'); ctx.declareSignal('FRAMEWORK_TEAM_FAILED', {error: 'string'}, 'framework team submission failed'); return async () => { try { const data = await ctx.shapeQuery('framework_team_frontend', 'getFormData'); const payload = {action: data && data.action ? data.action : '', order_data: data ? data.order_data : undefined, order_id: data ? data.order_id : undefined}; const result = await ctx.bridge('frameworkTeamApi', {method: 'POST', url: '/api/framework_team', route_id: 'r_framework_team', payload: payload}); ctx.emit('FRAMEWORK_TEAM_SUBMITTED', {action: payload.action || '', order_id: payload.order_id || ''}); return result; } catch (e) { ctx.emit('FRAMEWORK_TEAM_FAILED', {error: String(e && e.message ? e.message : e)}); throw e; } }; }
)(ctx); }
)(ctx); }
// <<< submitFrameworkTeam
