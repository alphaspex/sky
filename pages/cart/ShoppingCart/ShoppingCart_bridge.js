// >>> wire
function wire(ctx) { return (
(ctx) => {
  ctx.endpoint('cartApi', '/api/cart', {action: 'string', item_id: 'string', quantity: 'number', route_id: 'string'}, 'cart-001');
  ctx.validate('cartAction', {action: 'string', item_id: 'string', quantity: 'number', route_id: 'string'});
  ctx.route('ADD_ITEM', 'cartApi');
  ctx.route('ADD_ITEM', 'ShoppingCart.addItem');
}
)(ctx); }
// <<< wire
