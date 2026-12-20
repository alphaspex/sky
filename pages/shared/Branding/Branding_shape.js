// >>> drawBranding
function drawBranding(ctx) { return (
(ctx) => {
  const root = ctx.html('div', 'branding-shell', { class: 'branding-shell' }, '');

  const logo = ctx.html('div', 'branding-logo', { class: 'branding-logo' }, 'my Baby');
  const palette = ctx.html('div', 'branding-palette', { class: 'branding-palette' }, '');
  const typography = ctx.html('div', 'branding-typography', { class: 'branding-typography' }, '');
  const layoutShell = ctx.html('div', 'branding-layout-shell', { class: 'branding-layout-shell' }, '');

  root.appendChild(logo);
  root.appendChild(palette);
  root.appendChild(typography);
  root.appendChild(layoutShell);

  ctx.render('app-root');

  ctx.expose('setLogoText', (text) => { logo.textContent = text; }, 'update the store logo text');
  ctx.expose('setPaletteColor', (swatchId, color) => { const swatch = document.getElementById(swatchId); if (swatch) swatch.style.backgroundColor = color; }, 'update a palette swatch color');
  ctx.expose('setTypographyFont', (elementId, fontFamily) => { const el = document.getElementById(elementId); if (el) el.style.fontFamily = fontFamily; }, 'update typography font family');
}
)(ctx); }
// <<< drawBranding

// >>> drawLogo
function drawLogo(ctx) { return (
(ctx) => {
  const logo = ctx.html('div', 'branding-logo', { class: 'branding-logo' }, 'my Baby');
  ctx.render('branding-shell');
  ctx.expose('setLogoText', (text) => { logo.textContent = text; }, 'update the store logo text');
}
)(ctx); }
// <<< drawLogo

// >>> drawColorPalette
function drawColorPalette(ctx) { return (
(ctx) => {
  const palette = ctx.html('div', 'branding-palette', { class: 'branding-palette' }, '');
  const swatches = [
    { id: 'palette-swatch-soft-pink', color: '#FFD1DC', label: 'Soft Pink' },
    { id: 'palette-swatch-baby-blue', color: '#A2D2FF', label: 'Baby Blue' },
    { id: 'palette-swatch-cream', color: '#FFFDD0', label: 'Cream' },
    { id: 'palette-swatch-mint', color: '#D0F0C0', label: 'Mint' },
    { id: 'palette-swatch-lavender', color: '#E6E6FA', label: 'Lavender' }
  ];
  swatches.forEach(s => {
    const swatch = ctx.html('div', s.id, { class: 'palette-swatch', style: `background-color:${s.color}` }, s.label);
    palette.appendChild(swatch);
  });
  ctx.render('branding-shell');
  ctx.expose('setPaletteColor', (swatchId, color) => { const swatch = document.getElementById(swatchId); if (swatch) swatch.style.backgroundColor = color; }, 'update a palette swatch color');
}
)(ctx); }
// <<< drawColorPalette

// >>> drawTypography
function drawTypography(ctx) { return (
(ctx) => {
  const typography = ctx.html('div', 'branding-typography', { class: 'branding-typography' }, '');
  const heading = ctx.html('h1', 'typography-heading', { class: 'typography-sample', style: 'font-family: "Quicksand", sans-serif; font-size: 2rem;' }, 'my Baby');
  const body = ctx.html('p', 'typography-body', { class: 'typography-sample', style: 'font-family: "Nunito", sans-serif; font-size: 1rem;' }, 'Soft clothes for newborns, expecting parents, and gift-giving family.');
  typography.appendChild(heading);
  typography.appendChild(body);
  ctx.render('branding-shell');
  ctx.expose('setTypographyFont', (elementId, fontFamily) => { const el = document.getElementById(elementId); if (el) el.style.fontFamily = fontFamily; }, 'update typography font family');
}
)(ctx); }
// <<< drawTypography

// >>> drawLayoutShell
function drawLayoutShell(ctx) { return (
(ctx) => {
  const shell = ctx.html('div', 'branding-layout-shell', { class: 'branding-layout-shell' }, '');
  const header = ctx.html('header', 'layout-header', { class: 'layout-header' }, '');
  const main = ctx.html('main', 'layout-main', { class: 'layout-main' }, '');
  const footer = ctx.html('footer', 'layout-footer', { class: 'layout-footer' }, '');
  shell.appendChild(header);
  shell.appendChild(main);
  shell.appendChild(footer);
  ctx.render('branding-shell');
}
)(ctx); }
// <<< drawLayoutShell
