// >>> draw
function draw(ctx) { return (
function draw(ctx) {
  const container = ctx.html('div', 'shopping-cart', { className: 'shopping-cart' }, '');

  const title = ctx.html('h2', 'cart-title', {}, 'Shopping Cart');
  container.appendChild(title);

  const emptyMsg = ctx.html('div', 'cart-empty', { className: 'cart-empty', style: { display: 'none' } }, 'Your cart is empty.');
  container.appendChild(emptyMsg);

  const itemsList = ctx.html('div', 'cart-items', { className: 'cart-items' }, '');
  container.appendChild(itemsList);

  const totalRow = ctx.html('div', 'cart-total', { className: 'cart-total' }, 'Total: $0.00');
  container.appendChild(totalRow);

  const checkoutBtn = ctx.html('button', 'checkout-btn', { className: 'checkout-btn', disabled: true }, 'Checkout');
  container.appendChild(checkoutBtn);

  let items = [];

  function render() {
    itemsList.innerHTML = '';
    let total = 0;
    const hasItems = items.length > 0;
    emptyMsg.style.display = hasItems ? 'none' : 'block';
    items.forEach(item => {
      const row = ctx.html('div', 'cart-item-' + item.id, { className: 'cart-item' }, '');
      const nameEl = ctx.html('span', 'item-name-' + item.id, {}, item.name);
      const qtyEl = ctx.html('input', 'item-qty-' + item.id, { type: 'number', min: '1', value: item.qty }, '');
      const priceEl = ctx.html('span', 'item-price-' + item.id, {}, '$' + (item.price * item.qty).toFixed(2));
      const removeBtn = ctx.html('button', 'item-remove-' + item.id, { className: 'remove-btn' }, 'Remove');
      row.appendChild(nameEl);
      row.appendChild(qtyEl);
      row.appendChild(priceEl);
      row.appendChild(removeBtn);
      itemsList.appendChild(row);
      total += item.price * item.qty;
    });
    totalRow.textContent = 'Total: $' + total.toFixed(2);
    checkoutBtn.disabled = !hasItems;
  }

  ctx.expose('addItem', (item) => {
    const existing = items.find(i => i.id === item.id);
    if (existing) {
      existing.qty += item.qty || 1;
    } else {
      items.push({ id: item.id, name: item.name, price: item.price, qty: item.qty || 1 });
    }
    render();
  }, 'Add a new born baby clothes item to the cart');

  ctx.expose('updateItem', (id, qty) => {
    const item = items.find(i => i.id === id);
    if (item) {
      item.qty = Math.max(1, qty);
      render();
    }
  }, 'Update quantity of a cart item');

  ctx.expose('removeItem', (id) => {
    items = items.filter(i => i.id !== id);
    render();
  }, 'Remove an item from the cart');

  ctx.expose('getItems', () => items, 'Get current cart items');

  ctx.render('cart-root');
}
)(ctx); }
// <<< draw
