# >>> declare_bridge
def declare_bridge(ctx):
    ctx.route('/api/framework_team', 'POST', 'r_framework_team')
    ctx.feeds('framework_team_Logic')
    ctx.validate({"field": "action", "required": True, "type": "string", "enum": ["create", "read", "update", "delete"]})
    ctx.validate({"field": "order_id", "required": False, "type": "string"})
    ctx.validate({"field": "order_data", "required": False, "type": "dict"})
    ctx.validate({"if": {"field": "action", "in": ["update", "delete"]}, "then": {"field": "order_id", "required": True}})
    ctx.validate({"if": {"field": "action", "in": ["create", "update"]}, "then": {"field": "order_data", "required": True}})
# <<< declare_bridge
