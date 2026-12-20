# >>> declare_bridge
def declare_bridge(ctx):
    ctx.route('/api/inventory', 'POST', 'inventory-001')
    ctx.feeds('InventoryAPI')
# <<< declare_bridge
