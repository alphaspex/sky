// >>> draw
function draw(ctx) { return (
(ctx) => {
  const endpoint = {
    method: 'POST',
    route_id: 'order-001',
    url: '/api/order',
    schema: { order_data: 'dict' }
  };
  ctx.expose('getEndpoint', () => endpoint, 'returns the order API endpoint schema');
}
)(ctx); }
// <<< draw
