// >>> draw
function draw(ctx) { return (
(ctx) => {
  const container = ctx.html('div', 'order-api-ui-container', { style: 'font-family:sans-serif;padding:16px;max-width:600px;' }, '');
  const label = ctx.html('label', 'order-api-label', { style: 'display:block;margin-bottom:8px;font-weight:bold;' }, 'Order Data (JSON):');
  const textarea = ctx.html('textarea', 'order-api-textarea', { style: 'width:100%;height:120px;margin-bottom:12px;font-family:monospace;' }, '{\n  "order_data": {}\n}');
  const submitBtn = ctx.html('button', 'order-api-submit', { style: 'padding:8px 16px;background:#007bff;color:#fff;border:none;border-radius:4px;cursor:pointer;' }, 'Submit Order');
  const status = ctx.html('div', 'order-api-status', { style: 'margin-top:12px;padding:10px;background:#f8f9fa;border:1px solid #ddd;border-radius:4px;white-space:pre-wrap;' }, '');
  let submitting = false;
  async function handleSubmit() {
    if (submitting) return;
    const raw = textarea.value.trim();
    if (!raw) {
      status.textContent = 'Error: Empty textarea submission.';
      status.style.color = '#dc3545';
      return;
    }
    let orderData;
    try {
      orderData = JSON.parse(raw);
    } catch (e) {
      status.textContent = 'Error: Invalid JSON entered in the textarea.';
      status.style.color = '#dc3545';
      return;
    }
    submitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';
    status.textContent = '';
    try {
      const resp = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_data: orderData })
      });
      if (!resp.ok) {
        status.textContent = 'Error: Non-2xx HTTP response (' + resp.status + ' ' + resp.statusText + ')';
        status.style.color = '#dc3545';
        return;
      }
      const result = await resp.json();
      status.textContent = 'Success: ' + JSON.stringify(result, null, 2);
      status.style.color = '#28a745';
    } catch (err) {
      status.textContent = 'Error: Network failure or server error on POST /api/order: ' + err.message;
      status.style.color = '#dc3545';
    } finally {
      submitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Order';
    }
  }
  submitBtn.addEventListener('click', handleSubmit);
  ctx.expose('setOrderData', (data) => { textarea.value = JSON.stringify(data, null, 2); }, 'set order data in textarea');
  ctx.expose('getStatus', () => status.textContent, 'get current status message');
  ctx.render('app-root');
}
)(ctx); }
// <<< draw
