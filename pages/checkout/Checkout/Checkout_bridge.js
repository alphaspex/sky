// >>> wire
function wire(ctx) { return (
function wire(ctx) {
  ctx.endpoint('paymentApi', '/api/payment', {amount: 'number', currency: 'string', customer_id: 'string', payment_method: 'string'}, 'payment-001');
  ctx.validate('paymentApi', {amount: 'required|number', currency: 'required|string', customer_id: 'required|string', payment_method: 'required|string'});
  ctx.declareFlow('orderPaymentFlow', ['ORDER_COMPLETED', 'paymentApi'], {validate: true});
  ctx.route('ORDER_COMPLETED', 'paymentApi');
}
)(ctx); }
// <<< wire
