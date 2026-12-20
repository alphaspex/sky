// >>> wireInventorySubmitWithStatus
function wireInventorySubmitWithStatus(ctx) { return (
function wireInventorySubmitWithStatus(ctx) {
  ctx.declareSignal('INVENTORY_SUBMITTED', { routeId: 'string', endpoint: 'string', method: 'string', url: 'string' }, 'inventory submit signal');
  ctx.on('click', 'inventory-submit-btn', () => {
    ctx.emit('INVENTORY_SUBMITTED', { routeId: 'inventory-001', endpoint: 'inventoryApi', method: 'POST', url: '/api/inventory' });
    ctx.shapeQuery('InventoryAPIUI', 'setStatus', ['submitting']);
  });
}
)(ctx); }
// <<< wireInventorySubmitWithStatus
