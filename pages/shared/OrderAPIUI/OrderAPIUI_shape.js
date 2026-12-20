// >>> draw
function draw(ctx) { return (
(ctx) => {
  const el = ctx.html('div', 'order-api-ui', { class: 'order-api-ui' }, '');
  ctx.expose('setStatus', (status) => { el.textContent = `Order status: ${status}`; }, 'set order status display text');
  ctx.render('app-root');
}
)(ctx); }
// <<< draw
