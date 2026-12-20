// >>> wire
function wire(ctx) { return (
function wire(ctx) { return (
(ctx) => { ctx.endpoint('orderApi','/api/order',{'order_data':{'type':'object','required':['customer_id','items','total'],'properties':{'customer_id':{'type':'string'},'items':{'type':'array'},'total':{'type':'number'}}}}, 'order-001'); ctx.route('ORDER_STATUS_FETCHED','orderApi'); }
)(ctx); }
)(ctx); }
// <<< wire
