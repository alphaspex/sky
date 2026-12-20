// >>> wire
function wire(ctx) { return (
(ctx) => {
  ctx.endpoint('inventoryApi', '/api/inventory', {
    item_id: 'string',
    operation: 'string',
    quantity: 'float',
    route_id: 'string'
  }, 'inventory-001', { method: 'POST' });
  ctx.validate('inventorySubmitRule', {
    item_id: 'string',
    operation: 'string',
    quantity: 'float',
    route_id: 'string'
  });
  ctx.route('INVENTORY_SUBMITTED', 'inventoryApi');
}
)(ctx); }
// <<< wire
