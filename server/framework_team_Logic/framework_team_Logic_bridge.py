# >>> declare_bridge
def declare_bridge(ctx):
    ctx.route('/api/framework_team', 'POST', 'r_framework_team')
    ctx.feeds('framework_team')
# <<< declare_bridge
