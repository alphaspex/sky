// >>> draw
function draw(ctx) { return (
function draw(ctx) { return (
(ctx) => {
  const root = ctx.html('div', 'order-tracking-root', { class: 'order-tracking' });
  const timeline = ctx.html('div', 'order-tracking-timeline', { class: 'timeline' });
  const steps = [
    'Order Placed',
    'Payment Confirmed',
    'Order Processing',
    'Packed',
    'Shipped',
    'Out for Delivery',
    'Delivered',
    'Review Requested',
    'Review Submitted',
    'Order Complete'
  ];
  steps.forEach((label, i) => {
    const stepId = 'order-step-' + (i + 1);
    const step = ctx.html('div', stepId, { class: 'timeline-step' });
    const marker = ctx.html('div', stepId + '-marker', { class: 'step-marker' });
    const content = ctx.html('div', stepId + '-content', { class: 'step-content' });
    const title = ctx.html('div', stepId + '-title', { class: 'step-title' }, label);
    content.appendChild(title);
    step.appendChild(marker);
    step.appendChild(content);
    timeline.appendChild(step);
  });
  root.appendChild(timeline);
  ctx.render('order-tracking-root');
}
)(ctx); }
)(ctx); }
// <<< draw
