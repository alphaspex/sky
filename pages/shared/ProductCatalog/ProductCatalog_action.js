// >>> wireCatalog
function wireCatalog(ctx) { return (
function wireCatalog(ctx) {
  ctx.declareSignal('PRODUCT_SELECTED', { route_id: 'string' }, 'user selected a product');
  ctx.on('click', 'product-item', () => ctx.emit('PRODUCT_SELECTED', { route_id: 'product-001' }));
}
)(ctx); }
// <<< wireCatalog
