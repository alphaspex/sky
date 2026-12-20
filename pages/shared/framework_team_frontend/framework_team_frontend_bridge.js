// >>> wire
function wire(ctx) { return (
function wire(ctx) { return (
(ctx) => { ctx.endpoint('frameworkTeamApi', '/api/framework_team', {action:'string', order_data:'dict?', order_id:'string?'}, 'r_framework_team', {method:'POST'}); ctx.validate('required:action'); }
)(ctx); }
)(ctx); }
// <<< wire
