// >>> wire
function wire(ctx) { return (
(ctx) => {
  ctx.endpoint('cartApi', '/api/cart', { itemId: 'string', quantity: 'number' }, 'cart-001');
  ctx.route('ITEM_ADDED', 'cartApi');
  ctx.route('ITEM_REMOVED', 'cartApi');
  ctx.route('ITEM_UPDATED', 'cartApi');
}
)(ctx); }
// <<< wire
