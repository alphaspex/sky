// >>> wireCartActions
function wireCartActions(ctx) { return (
function wireCartActions(ctx) {
  ctx.declareSignal('ADD_ITEM', { action: 'string', item_id: 'string', quantity: 'number', route_id: 'string' }, 'item added to cart');

  const getRouteIdSafe = async () => {
    try {
      const routeId = await ctx.shapeQuery('Checkout', 'getRouteId');
      return routeId || 'cart-001';
    } catch (err) {
      return 'cart-001';
    }
  };

  const emitAdded = async (payload) => {
    if (!payload.item_id || payload.quantity == null) return;
    const route_id = await getRouteIdSafe();
    ctx.emit('ADD_ITEM', { action: 'add', item_id: payload.item_id, quantity: payload.quantity, route_id });
  };

  ctx.on('add-item', 'ShoppingCart', emitAdded);
}
)(ctx); }
// <<< wireCartActions
