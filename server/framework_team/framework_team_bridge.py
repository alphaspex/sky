# >>> declare_bridge
def declare_bridge(ctx):
    ctx.route('/api/framework_team', 'POST', 'r_framework_team')
    ctx.feeds('framework_team')
    ctx.validate({'field': 'action', 'required': True, 'type': 'string'})
    ctx.validate({'field': 'order_data', 'required': False, 'type': 'dict'})
    ctx.validate({'field': 'order_id', 'required': False, 'type': 'string'})
# <<< declare_bridge
