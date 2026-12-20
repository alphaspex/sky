# >>> declare_bridge
def declare_bridge(ctx):
    ctx.route('/api/inventory', 'POST', 'inventory-001')
    ctx.feeds('InventoryAPI_Logic')
    ctx.validate({'field': 'item_id', 'required': True, 'type': 'string'})
    ctx.validate({'field': 'operation', 'required': True, 'type': 'string'})
    ctx.validate({'field': 'quantity', 'required': True, 'type': 'number'})
    ctx.validate({'field': 'route_id', 'required': True, 'type': 'string'})
# <<< declare_bridge
