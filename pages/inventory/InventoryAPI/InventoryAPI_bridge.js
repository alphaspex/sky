// >>> wire
function wire(ctx) { return (
(ctx) => { ctx.endpoint('inventoryApi', '/api/inventory', {item_id: 'string', operation: 'string', quantity: 'number', route_id: 'string'}, 'inventory-001'); ctx.route('INVENTORY_SUBMITTED', 'inventoryApi'); }
)(ctx); }
// <<< wire
