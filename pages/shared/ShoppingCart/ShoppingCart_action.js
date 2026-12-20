// >>> wireCartActions
function wireCartActions(ctx) { return (
(ctx) => {
  ctx.declareSignal('ITEM_ADDED', { itemId: 'string', quantity: 'number' }, 'new born baby clothes item added to cart');
  ctx.declareSignal('ITEM_UPDATED', { itemId: 'string', quantity: 'number' }, 'cart item quantity updated');
  ctx.declareSignal('ITEM_REMOVED', { itemId: 'string' }, 'cart item removed');
  ctx.on('click', 'add-btn', () => ctx.emit('ITEM_ADDED', { itemId: 'cart-001', quantity: 1 }));
  ctx.on('click', 'update-btn', () => ctx.emit('ITEM_UPDATED', { itemId: 'cart-001', quantity: 2 }));
  ctx.on('click', 'remove-btn', () => ctx.emit('ITEM_REMOVED', { itemId: 'cart-001' }));
}
)(ctx); }
// <<< wireCartActions

// >>> handleCartSignals
function handleCartSignals(ctx) { return (
(ctx) => {
  ctx.onSignal('ITEM_ADDED', (payload) => {
    console.log('Item added:', payload.itemId, 'qty:', payload.quantity);
  });
  ctx.onSignal('ITEM_UPDATED', (payload) => {
    console.log('Item updated:', payload.itemId, 'qty:', payload.quantity);
  });
  ctx.onSignal('ITEM_REMOVED', (payload) => {
    console.log('Item removed:', payload.itemId);
  });
}
)(ctx); }
// <<< handleCartSignals
