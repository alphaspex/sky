// >>> wire
function wire(ctx) { return (
(ctx) => { ctx.endpoint('paymentApi', '/api/payment', {amount: 'number', orderId: 'string', routeId: 'string'}, 'payment-001'); ctx.route('ORDER_COMPLETED', 'paymentApi'); }
)(ctx); }
// <<< wire
