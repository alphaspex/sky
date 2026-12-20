// >>> draw
function draw(ctx) { return (
(ctx) => {
  const container = ctx.html('div', 'product-catalog', { className: 'product-catalog' });
  const header = ctx.html('h2', 'catalog-title', {}, 'New Born Baby Clothes');
  container.appendChild(header);
  const grid = ctx.html('div', 'catalog-grid', { className: 'catalog-grid' });
  container.appendChild(grid);
  const products = [
    { id: 'product-001', name: 'Organic Cotton Onesie', price: 24.99, image: 'onesie-organic.png' },
    { id: 'product-002', name: 'Baby Sleep Gown', price: 19.99, image: 'sleep-gown.png' },
    { id: 'product-003', name: 'Newborn Hat Set', price: 14.99, image: 'hat-set.png' },
    { id: 'product-004', name: 'Baby Mittens', price: 9.99, image: 'mittens.png' }
  ];
  products.forEach(p => {
    const card = ctx.html('div', 'card-' + p.id, { className: 'product-card' });
    const img = ctx.html('img', 'img-' + p.id, { src: p.image, alt: p.name, className: 'product-image' });
    const title = ctx.html('h3', 'title-' + p.id, {}, p.name);
    const price = ctx.html('p', 'price-' + p.id, {}, '$' + p.price.toFixed(2));
    const btn = ctx.html('button', 'btn-' + p.id, {}, 'Add to Cart');
    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(price);
    card.appendChild(btn);
    grid.appendChild(card);
  });
  ctx.render('app-root');
}
)(ctx); }
// <<< draw

// >>> init
function init(ctx) { return (
(ctx) => {
  // Initialize product catalog component
  ctx.draw();
}
)(ctx); }
// <<< init
