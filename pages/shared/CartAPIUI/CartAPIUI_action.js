// >>> wireCartApi
function wireCartApi(ctx) { return (
function wireCartApi(ctx) { return (
(ctx) => {
  ctx.declareSignal('ADD_ITEM', { action: 'string', item_id: 'string?', quantity: 'int?', route_id: 'string' }, 'ShoppingCart ADD_ITEM signal');
  ctx.declareSignal('CART_API_REQUEST', { action: 'string', item_id: 'string?', quantity: 'int?', route_id: 'string' }, 'Cart API request payload');
  ctx.on('ADD_ITEM', 'ShoppingCart', (payload) => {
    if (!payload || typeof payload !== 'object') {
      console.error('[CartAPIUI] Invalid ADD_ITEM payload:', payload);
      return;
    }
    const { action, item_id, quantity, route_id } = payload;
    if (!action || typeof action !== 'string') {
      console.error('[CartAPIUI] Missing or invalid action in ADD_ITEM payload');
      return;
    }
    if (route_id !== 'cart-001') {
      console.error('[CartAPIUI] route_id mismatch or missing cart-001:', route_id);
      return;
    }
    if ((action === 'add' || action === 'update') && (!item_id || typeof item_id !== 'string')) {
      console.error('[CartAPIUI] Missing item_id for action:', action);
      return;
    }
    if ((action === 'add' || action === 'update') && (quantity === undefined || typeof quantity !== 'number')) {
      console.error('[CartAPIUI] Missing quantity for action:', action);
      return;
    }
    ctx.emit('CART_API_REQUEST', { action, item_id, quantity, route_id });
  });
}
)(ctx); }
)(ctx); }
// <<< wireCartApi
