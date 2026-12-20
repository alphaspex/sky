// >>> wire
function wire(ctx) { return (
(ctx) => { ctx.endpoint('orderApi', '/api/order', { order_data: 'dict' }, 'order-001', { method: 'POST' }); ctx.route('ORDER_STATUS_FETCHED', 'orderApi'); }
)(ctx); }
// <<< wire
