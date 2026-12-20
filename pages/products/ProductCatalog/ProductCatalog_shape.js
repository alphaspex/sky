// >>> init
function init(ctx) { return (
const productApi = { url: '/api/product-001', method: 'GET', schemaKey: 'routeId', route_id: 'product-001' };
ctx.expose('getProductApi', () => productApi, 'product API wiring');
ctx.expose('routeProductSelected', (routeId) => { console.log('PRODUCT_SELECTED routed to', productApi.url, 'with route_id', routeId || productApi.route_id); }, 'route PRODUCT_SELECTED signal to productApi endpoint');
)(ctx); }
// <<< init
