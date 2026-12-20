// >>> wireProductSelected
function wireProductSelected(ctx) { return (
(ctx) => {
  ctx.declareSignal('PRODUCT_SELECTED', { routeId: 'string', endpoint: 'string' }, 'product selected');
  ctx.emit('PRODUCT_SELECTED', { routeId: 'product-001', endpoint: 'productApi' });
}
)(ctx); }
// <<< wireProductSelected
