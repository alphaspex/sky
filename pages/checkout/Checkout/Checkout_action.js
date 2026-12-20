// >>> wireCheckout
function wireCheckout(ctx) { return (
function wireCheckout(ctx) { return (
(ctx) => {
  ctx.declareSignal('ORDER_COMPLETED', { routeId: 'string', orderId: 'string', amount: 'number', currency: 'string', customer_id: 'string', payment_method: 'string' }, 'emitted when a completed order is processed');
  ctx.on('submit', 'checkout-form', () => {
    const routeId = 'payment-001';
    const orderId = 'ORD-' + Date.now();
    const amount = ctx.shapeQuery('Checkout', 'getOrderTotal') || 0;
    const currency = 'USD';
    const customer_id = 'customer-001';
    const payment_method = 'card';
    ctx.emit('ORDER_COMPLETED', { routeId, orderId, amount, currency, customer_id, payment_method });
  });
}
)(ctx); }
)(ctx); }
// <<< wireCheckout
