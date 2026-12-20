// >>> wire
function wire(ctx) { return (
(ctx) => { ctx.endpoint('inventoryApi', '/api/inventory', {}, 'inventory-001'); ctx.route('INVENTORY_SUBMITTED', 'inventoryApi'); }
)(ctx); }
// <<< wire
