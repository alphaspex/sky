# >>> declare_bridge
def declare_bridge(ctx):
    ctx.route('/api/product-001', 'GET', 'product-001')
    ctx.feeds('ProductAPI')
# <<< declare_bridge
