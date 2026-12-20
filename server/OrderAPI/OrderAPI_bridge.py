# >>> declare_bridge
def declare_bridge(ctx):
    ctx.route('/api/order', 'POST', 'order-001')
    ctx.feeds('OrderAPI')
    ctx.validate({'type': 'type_check', 'field': 'order_data', 'expected_type': 'dict'})
    ctx.validate({'type': 'required_fields', 'field': 'order_data', 'fields': ['customer_id', 'items']})
    ctx.validate({'type': 'type_check', 'field': 'order_data.customer_id', 'expected_type': 'str'})
    ctx.validate({'type': 'type_check', 'field': 'order_data.items', 'expected_type': 'list'})
# <<< declare_bridge
