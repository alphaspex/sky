# >>> declare_bridge
def declare_bridge(ctx):
    ctx.route('/api/reviews', 'POST', 'review-001')
    ctx.feeds('ReviewAPI')
# <<< declare_bridge
