# >>> declare_bridge
def declare_bridge(ctx):
    ctx.route('/api/auth', 'POST', 'auth-001')
    ctx.feeds('AuthAPI')
    ctx.validate({'field': 'email', 'rule': 'email_format'})
    ctx.validate({'field': 'password', 'rule': 'min_length:8'})
# <<< declare_bridge
