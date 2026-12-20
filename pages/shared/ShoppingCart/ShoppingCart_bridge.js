// >>> wire
function wire(ctx) { return (
(ctx) => {
  ctx.endpoint('cartApi', '/api/cart', { itemId: 'string', quantity: 'number' }, 'cart-001', { method: 'POST' });
  ctx.route('ADD_ITEM', 'cartApi');
}
)(ctx); }
// <<< wire
