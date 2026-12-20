// >>> wireCatalog
function wireCatalog(ctx) { return (
(ctx) => {
  ctx.declareSignal('PRODUCT_SELECTED', { routeId: 'string' }, 'user selected a product');
  ctx.on('click', 'product-item', () => ctx.emit('PRODUCT_SELECTED', { routeId: 'product-001' }));
}
)(ctx); }
// <<< wireCatalog
