# >>> declare_bridge
def declare_bridge(ctx):
    ctx.route('/api/order', 'POST', 'order-001')
    ctx.feeds('OrderAPI_Logic')
    ctx.validate({
        'field': 'order_data',
        'required': True,
        'type': 'dict',
        'schema': {
            'customer_id': {'type': 'string', 'required': True},
            'items': {'type': 'array', 'required': True},
            'total': {'type': 'number', 'required': True}
        }
    })
# <<< declare_bridge
