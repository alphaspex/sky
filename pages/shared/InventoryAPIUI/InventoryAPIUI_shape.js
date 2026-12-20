// >>> draw
function draw(ctx) { return (
function draw(ctx) {
  const container = ctx.html('div', 'inventory-api-ui-panel', { className: 'inventory-api-ui-panel' }, '');
  const title = ctx.html('h3', 'inventory-api-ui-title', {}, 'Inventory API');
  const status = ctx.html('div', 'inventory-api-ui-status', {}, 'Ready');
  const fetchBtn = ctx.html('button', 'inventory-api-ui-fetch-btn', {}, 'Fetch Inventory');
  const results = ctx.html('pre', 'inventory-api-ui-results', {}, '');
  container.appendChild(title);
  container.appendChild(status);
  container.appendChild(fetchBtn);
  container.appendChild(results);
  ctx.render('inventory-api-ui-root');
  ctx.expose('setStatus', (text) => { status.textContent = text; }, 'update status text');
  ctx.expose('setResults', (text) => { results.textContent = text; }, 'update results text');
}
)(ctx); }
// <<< draw
