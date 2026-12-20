// >>> draw
function draw(ctx) { return (
(ctx) => {
  const form = ctx.html('form', 'inventory-form', {method: 'POST', action: '/api/inventory'}, '');
  const itemIdInput = ctx.html('input', 'item-id', {type: 'hidden', name: 'item_id'}, '');
  const operationInput = ctx.html('input', 'operation', {type: 'hidden', name: 'operation'}, '');
  const quantityInput = ctx.html('input', 'quantity', {type: 'hidden', name: 'quantity'}, '');
  const routeIdInput = ctx.html('input', 'route-id', {type: 'hidden', name: 'route_id', value: 'inventory-001'}, '');
  form.appendChild(itemIdInput);
  form.appendChild(operationInput);
  form.appendChild(quantityInput);
  form.appendChild(routeIdInput);
  ctx.render('inventory-root');
  ctx.expose('submitInventory', (payload) => {
    document.getElementById('item-id').value = payload.item_id;
    document.getElementById('operation').value = payload.operation;
    document.getElementById('quantity').value = payload.quantity;
    form.submit();
  }, 'submit inventory payload to POST /api/inventory');
}
)(ctx); }
// <<< draw
