# >>> declare_bridge
def declare_bridge(ctx):
    ctx.route('/api/auth', 'POST', 'auth-001')
    ctx.feeds('AuthAPI_Logic')
    ctx.validate({"field": "email", "required": True, "type": "string", "format": "email"})
    ctx.validate({"field": "password", "required": True, "type": "string", "min_length": 8})
# <<< declare_bridge
