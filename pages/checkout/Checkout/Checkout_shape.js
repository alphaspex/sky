// >>> draw
function draw(ctx) { return (
function draw(ctx) {
  const container = ctx.html('div', 'checkout-page', { className: 'checkout-page' }, '');

  const header = ctx.html('h1', 'checkout-title', {}, 'Checkout - Completed Order');
  container.appendChild(header);

  const routeBadge = ctx.html('div', 'route-badge', {}, 'Route: payment-001');
  container.appendChild(routeBadge);

  const form = ctx.html('form', 'payment-form', { className: 'payment-form' }, '');

  const formTitle = ctx.html('h2', 'payment-title', {}, 'Payment Processing');
  form.appendChild(formTitle);

  const nameField = ctx.html('div', 'name-field', { className: 'field' }, '');
  const nameLabel = ctx.html('label', 'name-label', { for: 'cardholder-name', className: 'field-label' }, 'Cardholder Name');
  const nameInput = ctx.html('input', 'cardholder-name', { type: 'text', placeholder: 'Name on card', className: 'field-input', required: true }, '');
  nameField.appendChild(nameLabel);
  nameField.appendChild(nameInput);
  form.appendChild(nameField);

  const cardField = ctx.html('div', 'card-field', { className: 'field' }, '');
  const cardLabel = ctx.html('label', 'card-label', { for: 'card-number', className: 'field-label' }, 'Card Number');
  const cardInput = ctx.html('input', 'card-number', { type: 'text', placeholder: '1234 5678 9012 3456', className: 'field-input', required: true }, '');
  cardField.appendChild(cardLabel);
  cardField.appendChild(cardInput);
  form.appendChild(cardField);

  const expiryField = ctx.html('div', 'expiry-field', { className: 'field' }, '');
  const expiryLabel = ctx.html('label', 'expiry-label', { for: 'card-expiry', className: 'field-label' }, 'Expiry Date');
  const expiryInput = ctx.html('input', 'card-expiry', { type: 'text', placeholder: 'MM/YY', className: 'field-input', required: true }, '');
  expiryField.appendChild(expiryLabel);
  expiryField.appendChild(expiryInput);
  form.appendChild(expiryField);

  const cvvField = ctx.html('div', 'cvv-field', { className: 'field' }, '');
  const cvvLabel = ctx.html('label', 'cvv-label', { for: 'card-cvv', className: 'field-label' }, 'CVV');
  const cvvInput = ctx.html('input', 'card-cvv', { type: 'text', placeholder: '123', className: 'field-input', required: true }, '');
  cvvField.appendChild(cvvLabel);
  cvvField.appendChild(cvvInput);
  form.appendChild(cvvField);

  const submitBtn = ctx.html('button', 'submit-payment', { type: 'submit', className: 'submit-btn' }, 'Process Payment');
  form.appendChild(submitBtn);

  const hiddenMeta = ctx.html('div', 'payment-metadata', { style: { display: 'none' } }, '');
  const amountInput = ctx.html('input', 'hidden-amount', { type: 'hidden', name: 'amount', value: '64.77' }, '');
  const currencyInput = ctx.html('input', 'hidden-currency', { type: 'hidden', name: 'currency', value: 'USD' }, '');
  const customerIdInput = ctx.html('input', 'hidden-customer-id', { type: 'hidden', name: 'customer_id', value: '' }, '');
  const paymentMethodInput = ctx.html('input', 'hidden-payment-method', { type: 'hidden', name: 'payment_method', value: 'card' }, '');
  hiddenMeta.appendChild(amountInput);
  hiddenMeta.appendChild(currencyInput);
  hiddenMeta.appendChild(customerIdInput);
  hiddenMeta.appendChild(paymentMethodInput);
  form.appendChild(hiddenMeta);

  container.appendChild(form);

  const summary = ctx.html('div', 'order-summary', { className: 'order-summary' }, '');
  const summaryTitle = ctx.html('h2', 'summary-title', {}, 'Order Summary');
  summary.appendChild(summaryTitle);

  const itemsList = ctx.html('ul', 'order-items', {}, '');
  const item1 = ctx.html('li', 'order-item-1', {}, 'Newborn Baby Onesie - White - $19.99');
  const item2 = ctx.html('li', 'order-item-2', {}, 'Baby Sleep Gown - Pink - $24.99');
  const item3 = ctx.html('li', 'order-item-3', {}, 'Newborn Hat Set - Blue - $14.99');
  itemsList.appendChild(item1);
  itemsList.appendChild(item2);
  itemsList.appendChild(item3);
  summary.appendChild(itemsList);

  const subtotal = ctx.html('div', 'summary-subtotal', {}, 'Subtotal: $59.97');
  const tax = ctx.html('div', 'summary-tax', {}, 'Tax: $4.80');
  const shipping = ctx.html('div', 'summary-shipping', {}, 'Shipping: Free');
  const total = ctx.html('div', 'summary-total', {}, 'Total: $64.77');
  summary.appendChild(subtotal);
  summary.appendChild(tax);
  summary.appendChild(shipping);
  summary.appendChild(total);

  container.appendChild(summary);

  ctx.render('checkout-page');

  ctx.expose('getRouteId', () => 'payment-001', 'returns the payment route id');
  ctx.expose('getOrderTotal', () => 64.77, 'returns the order total amount');
  ctx.expose('getPaymentPayload', () => ({
    amount: 64.77,
    currency: 'USD',
    customer_id: '',
    payment_method: 'card'
  }), 'returns the aligned payment payload for /api/payment');
}
)(ctx); }
// <<< draw
