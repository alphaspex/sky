// >>> draw
function draw(ctx) { return (
(ctx) => {
  const header = ctx.html('header', 'infra-header', { class: 'infra-header' });
  const logo = ctx.html('div', 'infra-logo', { class: 'infra-logo' }, 'Branding');
  const nav = ctx.html('nav', 'infra-nav', { class: 'infra-nav' });
  const homeLink = ctx.html('a', 'infra-nav-home', { class: 'infra-nav-link', href: '/home' }, 'Home');
  const productsLink = ctx.html('a', 'infra-nav-products', { class: 'infra-nav-link', href: '/products' }, 'Products');
  const cartLink = ctx.html('a', 'infra-nav-cart', { class: 'infra-nav-link', href: '/cart' }, 'Cart');
  const checkoutLink = ctx.html('a', 'infra-nav-checkout', { class: 'infra-nav-link', href: '/checkout' }, 'Checkout');
  const accountLink = ctx.html('a', 'infra-nav-account', { class: 'infra-nav-link', href: '/account' }, 'Account');
  const orderTrackingLink = ctx.html('a', 'infra-nav-order-tracking', { class: 'infra-nav-link', href: '/order-tracking' }, 'Order Tracking');
  const cartIndicator = ctx.html('div', 'infra-cart-indicator', { class: 'infra-cart-indicator' }, 'ShoppingCart');
  const authState = ctx.html('div', 'infra-auth-state', { class: 'infra-auth-state' }, 'Auth');
  const main = ctx.html('main', 'infra-main', { class: 'infra-main' });
  const footer = ctx.html('footer', 'infra-footer', { class: 'infra-footer' });
  const footerText = ctx.html('div', 'infra-footer-text', { class: 'infra-footer-text' }, 'Footer');
  nav.appendChild(homeLink);
  nav.appendChild(productsLink);
  nav.appendChild(cartLink);
  nav.appendChild(checkoutLink);
  nav.appendChild(accountLink);
  nav.appendChild(orderTrackingLink);
  header.appendChild(logo);
  header.appendChild(nav);
  header.appendChild(cartIndicator);
  header.appendChild(authState);
  footer.appendChild(footerText);
  ctx.render('app-root');
}
)(ctx); }
// <<< draw
