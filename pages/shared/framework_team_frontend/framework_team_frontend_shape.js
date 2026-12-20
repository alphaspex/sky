// >>> draw
function draw(ctx) { return (
(ctx) => { ctx.html('div', 'probe-root', {style: 'display:flex;flex-direction:column;gap:8px;max-width:480px;'}); ctx.html('input', 'action_input', {type: 'text', value: 'durability.probe', placeholder: 'action'}); ctx.html('textarea', 'order_data_textarea', {placeholder: 'order_data JSON'}); ctx.html('input', 'order_id_input', {type: 'text', placeholder: 'order_id'}); ctx.html('button', 'submit', {type: 'button'}, 'Submit'); ctx.html('div', 'status', {style: 'overflow:auto;'}, 'idle'); ctx.html('div', 'results', {style: 'overflow:auto;'}, ''); ctx.render('app-root'); }
)(ctx); }
// <<< draw
