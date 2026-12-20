// >>> wire
function wire(ctx) { return (
(ctx) => { ctx.endpoint('orderApi', '/api/order/:orderId', { routeId: 'string' }, 'order-001'); ctx.route('ORDER_STATUS_FETCHED', 'orderApi'); }
)(ctx); }
// <<< wire
