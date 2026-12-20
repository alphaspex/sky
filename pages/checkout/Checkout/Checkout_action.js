// >>> wireCheckout
function wireCheckout(ctx) { return (
(ctx) => {
  ctx.declareSignal('ORDER_COMPLETED', { routeId: 'string', orderId: 'string', amount: 'number' }, 'emitted when a completed order is processed');
  ctx.on('submit', 'checkout-form', () => {
    const routeId = 'payment-001';
    const orderId = 'ORD-' + Date.now();
    const amount = 0;
    ctx.emit('ORDER_COMPLETED', { routeId, orderId, amount });
  });
}
)(ctx); }
// <<< wireCheckout
