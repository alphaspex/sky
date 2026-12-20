// >>> wireOrderTracking
function wireOrderTracking(ctx) { return (
function wireOrderTracking(ctx) { return (
(ctx) => {
  ctx.declareSignal('ORDER_STATUS_FETCHED', { routeId: 'string', status: 'string', updatedAt: 'string' }, 'Order status fetched for route');
  ctx.on('orderStatusFetch', 'order-tracking', () => {
    ctx.emit('ORDER_STATUS_FETCHED', { routeId: 'order-001', status: 'tracking', updatedAt: new Date().toISOString() });
  });
}
)(ctx); }
)(ctx); }
// <<< wireOrderTracking
