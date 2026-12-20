// >>> wire
function wire(ctx) { return (
(ctx) => {
  ctx.endpoint('orderApi', '/api/order', { order_data: 'dict' }, 'order-001', { method: 'POST' });
  ctx.validate('orderApi', { order_data: 'required|object|min:1' });
}
)(ctx); }
// <<< wire
