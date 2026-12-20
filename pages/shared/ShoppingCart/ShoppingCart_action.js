// >>> wireCartActions
function wireCartActions(ctx) { return (
function wireCartActions(ctx) { return (
(ctx) => {
  ctx.declareSignal('ADD_ITEM', { action: 'string', item_id: 'string', quantity: 'number', route_id: 'string' }, 'CartAPI add item signal');
  ctx.on('click', 'add-btn', () => {
    const payload = { action: 'add', item_id: 'cart-001', quantity: 1, route_id: 'cart-001' };
    ctx.emit('ADD_ITEM', payload);
  });
  ctx.on('click', 'update-btn', () => {
    const payload = { action: 'update', item_id: 'cart-001', quantity: 2, route_id: 'cart-001' };
    ctx.emit('ADD_ITEM', payload);
  });
  ctx.on('click', 'remove-btn', () => {
    const payload = { action: 'remove', item_id: 'cart-001', quantity: 0, route_id: 'cart-001' };
    ctx.emit('ADD_ITEM', payload);
  });
}
)(ctx); }
)(ctx); }
// <<< wireCartActions

// >>> handleCartSignals
function handleCartSignals(ctx) { return (
function handleCartSignals(ctx) { return (
(ctx) => {
  ctx.onSignal('ADD_ITEM', (payload) => {
    console.log('ADD_ITEM received:', payload.action, payload.item_id, 'qty:', payload.quantity, 'route:', payload.route_id);
  });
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
)(ctx); }
// <<< handleCartSignals
