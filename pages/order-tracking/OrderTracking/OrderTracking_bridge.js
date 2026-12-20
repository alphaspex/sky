// >>> wire
function wire(ctx) { return (
function wire(ctx) { return (
(ctx) => { ctx.endpoint('orderApi','/api/order',{},'order-001'); ctx.route('ORDER_STATUS_FETCHED','orderApi'); }
)(ctx); }
)(ctx); }
// <<< wire
