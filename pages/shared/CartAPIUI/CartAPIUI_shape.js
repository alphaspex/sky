// >>> draw
function draw(ctx) { return (
function draw(ctx) {
  const container = ctx.html('div', 'cartapiui-container', { className: 'cartapiui-panel' });

  const title = ctx.html('h3', 'cartapiui-title', {}, 'Cart API');

  const actionLabel = ctx.html('label', 'cartapiui-action-label', { for: 'cartapiui-action' }, 'Action');
  const actionSelect = ctx.html('select', 'cartapiui-action', { id: 'cartapiui-action' });
  const addOption = ctx.html('option', 'cartapiui-opt-add', { value: 'add' }, 'Add');
  const removeOption = ctx.html('option', 'cartapiui-opt-remove', { value: 'remove' }, 'Remove');
  const listOption = ctx.html('option', 'cartapiui-opt-list', { value: 'list' }, 'List');

  const itemIdLabel = ctx.html('label', 'cartapiui-itemid-label', { for: 'cartapiui-item_id' }, 'Item ID');
  const itemIdInput = ctx.html('input', 'cartapiui-item_id', { type: 'text', id: 'cartapiui-item_id', placeholder: 'item id' });

  const quantityLabel = ctx.html('label', 'cartapiui-qty-label', { for: 'cartapiui-quantity' }, 'Quantity');
  const quantityInput = ctx.html('input', 'cartapiui-quantity', { type: 'number', id: 'cartapiui-quantity', placeholder: 'qty', min: '1' });

  const routeIdLabel = ctx.html('label', 'cartapiui-routeid-label', { for: 'cartapiui-route_id' }, 'Route ID');
  const routeIdInput = ctx.html('input', 'cartapiui-route_id', { type: 'text', id: 'cartapiui-route_id', value: 'cart-001', readOnly: true });

  const submitBtn = ctx.html('button', 'cartapiui-submit', { type: 'button' }, 'Submit');

  const statusDiv = ctx.html('div', 'cartapiui-status', { className: 'cartapiui-status' }, '');

  ctx.render('app-root');

  ctx.expose('setStatus', (msg, type) => {
    statusDiv.textContent = msg;
    statusDiv.className = 'cartapiui-status ' + (type || '');
  }, 'set status message');

  ctx.expose('getFormData', () => {
    return {
      action: actionSelect.value,
      item_id: itemIdInput.value || undefined,
      quantity: quantityInput.value ? parseInt(quantityInput.value, 10) : undefined,
      route_id: routeIdInput.value
    };
  }, 'get current form values');

  ctx.expose('submitCart', async () => {
    const data = {
      action: actionSelect.value,
      item_id: itemIdInput.value || undefined,
      quantity: quantityInput.value ? parseInt(quantityInput.value, 10) : undefined,
      route_id: routeIdInput.value
    };

    if (!data.route_id) {
      setStatus('Missing route_id', 'error');
      return { ok: false, error: 'Missing route_id' };
    }
    if ((data.action === 'add' || data.action === 'remove') && !data.item_id) {
      setStatus('Item ID required for ' + data.action, 'error');
      return { ok: false, error: 'Item ID required' };
    }
    if (data.quantity !== undefined && data.quantity <= 0) {
      setStatus('Quantity must be positive', 'error');
      return { ok: false, error: 'Quantity must be positive' };
    }

    return { ok: false, error: 'Network access not permitted in shape layer' };
  }, 'submit cart API POST');
}
)(ctx); }
// <<< draw
