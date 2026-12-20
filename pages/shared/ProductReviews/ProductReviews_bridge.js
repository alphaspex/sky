// >>> wire
function wire(ctx) { return (
(ctx) => { ctx.endpoint('reviewApi', '/api/reviews', {}, 'review-001'); }
)(ctx); }
// <<< wire
