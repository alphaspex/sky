// >>> wire
function wire(ctx) { return (
(ctx) => { ctx.endpoint('productApi', '/api/products/:routeId', { routeId: 'string' }, 'product-001'); ctx.route('PRODUCT_SELECTED', 'productApi'); }
)(ctx); }
// <<< wire
