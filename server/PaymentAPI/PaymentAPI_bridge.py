# >>> declare_bridge
def declare_bridge(ctx):
    ctx.route('/api/payment', 'POST', 'payment-001')
    ctx.feeds('PaymentAPI')
# <<< declare_bridge
