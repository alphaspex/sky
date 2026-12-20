// >>> draw
function draw(ctx) { return (
function draw(ctx) { return (
(ctx) => { const root = ctx.html('div', 'probe-root', {style: 'display:flex;flex-direction:column;gap:8px;max-width:480px;'}); const actionEl = ctx.html('input', 'action_input', {type: 'text', value: 'durability.probe', placeholder: 'action'}); const orderDataEl = ctx.html('textarea', 'order_data_textarea', {placeholder: 'order_data JSON'}); const orderIdEl = ctx.html('input', 'order_id_input', {type: 'text', placeholder: 'order_id'}); ctx.html('button', 'submit', {type: 'button'}, 'Submit'); ctx.html('div', 'status', {style: 'overflow:auto;'}, 'idle'); ctx.html('div', 'results', {style: 'overflow:auto;'}, ''); ctx.expose('getFormData', () => { let order_data = null; const raw = orderDataEl && orderDataEl.value ? String(orderDataEl.value).trim() : ''; if (raw) { try { order_data = JSON.parse(raw); } catch (e) { order_data = null; } } return { action: actionEl ? actionEl.value : '', order_data: order_data, order_id: orderIdEl ? orderIdEl.value : '' }; }, 'return {action, order_data, order_id} read from action_input/order_data_textarea/order_id_input'); ctx.render('app-root'); }
)(ctx); }
)(ctx); }
// <<< draw
