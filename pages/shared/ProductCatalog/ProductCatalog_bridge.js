// >>> wire
function wire(ctx) { return (
(ctx) => {
  ctx.endpoint('productApi', '/api/product-001', { route_id: 'string' }, 'product-001', { method: 'GET' });
  ctx.validate({ route_id: 'string' });
  ctx.route('PRODUCT_SELECTED', 'productApi');
}
)(ctx); }
// <<< wire
