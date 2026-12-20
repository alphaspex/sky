// >>> wireOrderTracking
function wireOrderTracking(ctx) { return (
(ctx) => { ctx.declareSignal('ORDER_STATUS_FETCHED', {order_data: 'object'}, 'Order status fetched from OrderTracking'); ctx.on('ORDER_STATUS_FETCHED', 'OrderTracking', (payload) => { const data = payload && payload.order_data; if (!data || typeof data !== 'object') { return; } ctx.emit('ORDER_STATUS_FETCHED', {order_data: data}); ctx.shapeQuery('OrderAPIUI', 'setOrderData', {order_data: data}); }); }
)(ctx); }
// <<< wireOrderTracking

// >>> forwardOrderToEndpoint
function forwardOrderToEndpoint(ctx) { return (
(ctx) => { ctx.shapeQuery('Checkout', 'getRouteId', {}); }
)(ctx); }
// <<< forwardOrderToEndpoint
