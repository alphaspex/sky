// >>> draw
function draw(ctx) { return (
function draw(ctx) {
  const container = ctx.html('div', 'shopping-cart', { class: 'shopping-cart' }, '');
  const header = ctx.html('h2', 'cart-title', {}, 'Shopping Cart');
  const itemsList = ctx.html('ul', 'cart-items', { class: 'cart-items' }, '');
  const emptyMsg = ctx.html('p', 'cart-empty', { class: 'cart-empty', style: 'display:none' }, 'Your cart is empty.');
  const total = ctx.html('div', 'cart-total', { class: 'cart-total' }, 'Total: $0.00');
  const checkoutBtn = ctx.html('button', 'checkout-btn', { class: 'checkout-btn', disabled: true }, 'Checkout');

  ctx.expose('setCartItems', (items) => {
    // placeholder: cart items logic must be implemented without DOM events or network access
  }, 'replace cart items and re-render');

  ctx.expose('addItem', (item) => {
    // placeholder
  }, 'add or merge an item into the cart');

  ctx.expose('removeItem', (itemId, routeId) => {
    // placeholder
  }, 'remove an item from the cart');

  ctx.expose('updateQuantity', (itemId, quantity, routeId) => {
    // placeholder
  }, 'update quantity for a specific item');

  ctx.expose('clearCart', () => {
    // placeholder
  }, 'clear all cart items');

  ctx.render('cart-root');
}
)(ctx); }
// <<< draw
