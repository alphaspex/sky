# >>> declare_bridge
def declare_bridge(ctx):
    ctx.route('/api/cart', 'POST', 'cart-001')
    ctx.feeds('CartAPI')
# <<< declare_bridge
