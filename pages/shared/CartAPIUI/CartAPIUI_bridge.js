// >>> wire
function wire(ctx) { return (
function wire(ctx) {
  ctx.endpoint('cartApi', '/api/cart', { action: 'string', item_id: 'string?', quantity: 'int?', route_id: 'string' }, 'cart-001');
  ctx.route('ADD_ITEM', 'cartApi');
  ctx.validate('action', 'required');
  ctx.validate('item_id', 'required');
  ctx.validate('quantity', 'positive_integer');
  ctx.validate('route_id', 'required');
  ctx.validate('route_id', 'equals', 'cart-001');
}
)(ctx); }
// <<< wire
